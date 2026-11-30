# Spec Delta: bulk-generation

## Purpose

Lets users turn a CSV file into many QR codes at once, entirely on their own device, with a validation report and a single ZIP download.

## ADDED Requirements

### Requirement: Local CSV processing
The system SHALL read, parse and validate the uploaded CSV file on the user's device in a background worker, and MUST NOT send the file or any of its contents to a server.

#### Scenario: Upload a CSV
- **WHEN** the user selects a CSV file
- **THEN** the file is parsed in a Web Worker
- **AND** no network request contains any part of the file

### Requirement: Accepted CSV input
The system SHALL accept UTF-8 CSV files (with or without BOM) up to 1 MB, with a header row and comma, semicolon or tab delimiters detected automatically. Other files MUST be rejected with a message stating the accepted format.

#### Scenario: Semicolon-separated file
- **WHEN** the user uploads a CSV using `;` as delimiter
- **THEN** columns are detected correctly from the header row

#### Scenario: Wrong file type
- **WHEN** the user uploads an `.xlsx` file
- **THEN** the file is rejected with a message asking for a CSV file

### Requirement: Column mapping
The system SHALL let the user choose one QR type per batch and map CSV columns to that type's input fields, pre-selecting columns whose header matches a field name case-insensitively. Generation MUST NOT start until every required field is mapped.

#### Scenario: Automatic mapping
- **WHEN** the type is Wi-Fi and the CSV headers are `SSID,Password,Security`
- **THEN** the SSID, password and security fields are pre-mapped to those columns

#### Scenario: Required field unmapped
- **WHEN** the type is URL and no column is mapped to the URL field
- **THEN** the Generate button is disabled and the unmapped field is indicated

### Requirement: Per-row validation report
Before generating, the system SHALL validate every row with the same rules as single generation and show a report listing, for each invalid row, its row number, field and error message, plus counts of valid and invalid rows. Invalid rows MUST be skipped, not stop the batch.

#### Scenario: Mixed-validity file
- **WHEN** a 20-row file has 2 rows with invalid email addresses
- **THEN** the report shows 18 valid and 2 invalid rows with their row numbers and the `email.address.invalid` message
- **AND** generation produces 18 codes

### Requirement: Free batch limit
The system SHALL generate at most 50 codes per batch, state this limit before upload, and when a file has more than 50 data rows, tell the user the row count and process only the first 50 rows after the user confirms.

#### Scenario: File with 120 rows
- **WHEN** the user uploads a file with 120 data rows
- **THEN** the system states that only the first 50 rows will be processed and asks for confirmation
- **AND** after confirmation the ZIP contains at most 50 codes

### Requirement: Shared style for the batch
All codes in a batch SHALL use the same style options, logo, error-correction level and output format (PNG or SVG) chosen by the user, with the same rendering rules as single generation (including the 4-module quiet zone and automatic level H with a logo), except that PNG size is limited to 256–2048 px.

#### Scenario: Batch with logo
- **WHEN** the user adds a logo and generates a batch
- **THEN** every code in the ZIP contains the logo and decodes to its row's payload

### Requirement: ZIP download
The system SHALL produce one ZIP file containing one image per valid row. File names SHALL come from an optional user-selected column, sanitised to letters, digits, `-` and `_`, or default to `qr-<row number>`; duplicate names MUST receive a numeric suffix.

#### Scenario: Duplicate names
- **WHEN** two rows have the name column value `Table 1`
- **THEN** the ZIP contains `Table-1.png` and `Table-1-2.png`

#### Scenario: No name column
- **WHEN** no name column is selected
- **THEN** files are named `qr-1.png`, `qr-2.png`, … by data row number

### Requirement: Responsive during generation
The page SHALL remain responsive during parsing and generation: it MUST show progress, offer a Cancel action, and keep main-thread tasks under 200 ms.

#### Scenario: Cancel mid-run
- **WHEN** the user clicks Cancel after 20 of 50 codes
- **THEN** generation stops, no ZIP is downloaded, and the form remains usable

#### Scenario: Typing during generation
- **WHEN** a 50-row batch is generating on a throttled mid-range device
- **THEN** no main-thread task exceeds 200 ms

### Requirement: Safe validation report export
The system SHALL let the user download the validation report as CSV, generated locally, and MUST prefix any cell beginning with `=`, `+`, `-` or `@` with a single quote to prevent spreadsheet formula injection.

#### Scenario: Malicious cell value
- **WHEN** an invalid row contains the value `=HYPERLINK("http://x")`
- **THEN** the exported report cell begins with `'=HYPERLINK`
