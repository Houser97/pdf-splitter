## ADDED Requirements

### Requirement: Create and download a new PDF
The system SHALL create a new PDF document containing only the selected pages and make it available for download.

#### Scenario: Download split PDF
- **WHEN** a user has selected at least one page and clicks the "Download" button
- **THEN** the system SHALL generate a new PDF with the selected pages in the order they were selected.
- **AND** the system SHALL trigger a download of the new PDF file.
