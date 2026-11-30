<#
.SYNOPSIS
  FreelyQR developer helper for Windows.

.EXAMPLE
  .\run.ps1           # start the Astro dev server (same as: .\run.ps1 dev)
  .\run.ps1 help      # list all tasks
  .\run.ps1 setup     # first-time install (dependencies + Playwright Chromium)
  .\run.ps1 check     # run the same pipeline as CI
#>
[CmdletBinding()]
param(
  [Parameter(Position = 0)]
  [ValidateSet('help', 'setup', 'dev', 'build', 'preview', 'test', 'e2e', 'lint', 'format', 'check', 'clean')]
  [string]$Task = 'dev'
)

$ErrorActionPreference = 'Stop'
Set-Location -Path $PSScriptRoot

function Invoke-Step {
  param([string]$Name, [string[]]$Command)
  Write-Host "==> $Name" -ForegroundColor Cyan
  # Native tools write progress to stderr; judge success by exit code only.
  $ErrorActionPreference = 'Continue'
  $exe = $Command[0]
  [string[]]$rest = @($Command | Select-Object -Skip 1)
  & $exe @rest
  if ($LASTEXITCODE -ne 0) {
    Write-Host "FAILED: $Name (exit code $LASTEXITCODE)" -ForegroundColor Red
    exit $LASTEXITCODE
  }
}

function Assert-Tool {
  param([string]$Tool, [string]$Hint)
  if (-not (Get-Command $Tool -ErrorAction SilentlyContinue)) {
    Write-Host "Missing '$Tool'. $Hint" -ForegroundColor Red
    exit 1
  }
}

function Show-Help {
  Write-Host @'
Usage: .\run.ps1 [task]      (no task = dev)

  help     Show this list
  setup    Install dependencies and the Playwright Chromium browser
  dev      Start the Astro dev server (http://localhost:4321)
  build    Build the static site to apps/web/dist
  preview  Build, then serve the production build locally
  test     Run Vitest unit tests
  e2e      Build, then run Playwright end-to-end tests
  lint     Run ESLint and the Prettier check
  format   Format all files with Prettier
  check    Run the full CI pipeline locally (frozen install, typecheck,
           lint, format, unit, build, e2e, OpenSpec strict validation)
  clean    Remove build output, caches and test reports
'@
}

Assert-Tool -Tool 'node' -Hint 'Install Node.js 24 (see .nvmrc).'
Assert-Tool -Tool 'pnpm' -Hint "Run 'corepack enable' or install pnpm 11."

switch ($Task) {
  'help' { Show-Help }

  'setup' {
    Invoke-Step 'Install dependencies' @('pnpm', 'install')
    Invoke-Step 'Install Playwright Chromium' @('pnpm', 'exec', 'playwright', 'install', 'chromium')
  }

  'dev' {
    if (-not (Test-Path 'node_modules')) {
      Invoke-Step 'Install dependencies' @('pnpm', 'install')
    }
    Write-Host 'Tip: .\run.ps1 help lists all tasks. Press Ctrl+C to stop.' -ForegroundColor DarkGray
    Invoke-Step 'Dev server' @('pnpm', 'dev')
  }

  'build' { Invoke-Step 'Build' @('pnpm', 'build') }

  'preview' {
    Invoke-Step 'Build' @('pnpm', 'build')
    Invoke-Step 'Preview' @('pnpm', 'preview')
  }

  'test' { Invoke-Step 'Unit tests' @('pnpm', 'test') }

  'e2e' {
    Invoke-Step 'Build' @('pnpm', 'build')
    Invoke-Step 'End-to-end tests' @('pnpm', 'test:e2e')
  }

  'lint' {
    Invoke-Step 'Lint' @('pnpm', 'lint')
    Invoke-Step 'Format check' @('pnpm', 'format:check')
  }

  'format' { Invoke-Step 'Format' @('pnpm', 'format') }

  'check' {
    Invoke-Step 'Install (frozen lockfile)' @('pnpm', 'install', '--frozen-lockfile')
    Invoke-Step 'Typecheck' @('pnpm', 'typecheck')
    Invoke-Step 'Lint' @('pnpm', 'lint')
    Invoke-Step 'Format check' @('pnpm', 'format:check')
    Invoke-Step 'Unit tests' @('pnpm', 'test')
    Invoke-Step 'Build' @('pnpm', 'build')
    Invoke-Step 'End-to-end tests' @('pnpm', 'test:e2e')
    if (Get-Command 'openspec' -ErrorAction SilentlyContinue) {
      Invoke-Step 'OpenSpec validation' @('openspec', 'validate', '--all', '--strict', '--no-interactive')
    } else {
      Write-Host 'Skipping OpenSpec validation (openspec CLI not installed).' -ForegroundColor Yellow
    }
    Write-Host 'All checks passed.' -ForegroundColor Green
  }

  'clean' {
    $paths = @(
      'apps/web/dist', 'apps/web/.astro', 'coverage',
      'test-results', 'playwright-report', 'blob-report'
    )
    foreach ($p in $paths) {
      if (Test-Path $p) {
        Remove-Item -Recurse -Force -Confirm:$false $p
        Write-Host "Removed $p"
      }
    }
  }
}
