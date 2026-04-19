## Context

This document outlines the technical design for a client-side PDF splitting and merging application. The goal is to create a frontend-only application that allows users to upload PDFs, select pages, and download a new, combined PDF. All file processing must occur in the browser to ensure user privacy.

The MVP will focus on splitting a single PDF.

## Goals / Non-Goals

**Goals:**
- Create a React application using TypeScript, Vite, and Tailwind CSS.
- Allow users to upload a single PDF file.
- Render thumbnails of each page in the PDF.
- Allow users to select one or more pages.
- Generate and download a new PDF containing only the selected pages.
- Ensure all processing is done client-side.

**Non-Goals:**
- Multi-file upload and merging (post-MVP).
- Server-side processing or file storage.
- User accounts or authentication.
- Advanced PDF editing features (e.g., annotations, form filling).

## Decisions

1.  **Framework/Tooling**:
    - **React**: For building the user interface. It's a popular and robust library for single-page applications.
    - **TypeScript**: For static typing, improving code quality and maintainability.
    - **Vite**: For fast development and optimized builds.
    - **Tailwind CSS**: For rapid UI development with a utility-first approach.

2.  **PDF Processing Library**:
    - **`pdf-lib`**: A powerful library for creating and modifying PDF documents in JavaScript. It can run in the browser, has good documentation, and supports the necessary features for splitting and merging PDFs.
    - **Alternative**: `jsPDF`. While good for creating PDFs from scratch, `pdf-lib` is better suited for modifying existing documents.

3.  **State Management**:
    - **React Context API with `useReducer`**: For managing application state, such as the uploaded file, page selections, and processing status. This is sufficient for the MVP's complexity and avoids adding external dependencies like Redux.

4.  **File Handling**:
    - **`File` API**: The application will use the browser's `File` API to handle file uploads. The PDF will be read into an `ArrayBuffer` for processing with `pdf-lib`.

## Risks / Trade-offs

- **Performance with large PDFs**: Processing very large PDFs on the client-side could be slow and memory-intensive, potentially leading to a poor user experience or browser crashes.
    - **Mitigation**: For the MVP, we will accept this risk. Post-MVP, we can investigate using web workers to offload processing from the main thread and display progress indicators.
- **Browser Compatibility**: The `File` API and `pdf-lib` are well-supported in modern browsers, but older browsers may have issues.
    - **Mitigation**: We will define and test against a list of supported modern browsers (e.g., latest versions of Chrome, Firefox, Safari, Edge).

## Open Questions

- None for the MVP.
