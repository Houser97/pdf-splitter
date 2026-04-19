## Why

Users need a way to split and merge PDF files without uploading them to a server. This provides a secure and private way to manipulate PDF documents directly in the browser.

## What Changes

- A new frontend application will be created using React, TypeScript, Vite, and Tailwind CSS.
- Users will be able to upload a single PDF file.
- Users will be able to select specific pages from the uploaded PDF.
- Users will be able to download a new PDF containing only the selected pages.
- All processing will happen client-side.

## Capabilities

### New Capabilities
- `pdf-load`: Allow users to upload a PDF file.
- `pdf-render`: Render pages of the uploaded PDF.
- `pdf-page-selection`: Allow users to select pages for the new PDF.
- `pdf-split`: Create and download a new PDF with selected pages.

### Modified Capabilities
- None

## Impact

- This is a new, standalone frontend application.
- It will have no impact on existing systems.
- It will use client-side libraries like `pdf-lib` or similar for PDF manipulation.
