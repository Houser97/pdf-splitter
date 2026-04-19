import React, { useContext } from 'react';
import { PDFContext } from '../context/PDFContext';
import { PDFDocument } from 'pdf-lib';

const Toolbar: React.FC = () => {
  const { state } = useContext(PDFContext);

  const handleDownload = async () => {
    if (state.pdfFile && state.selectedPages.length > 0) {
      const reader = new FileReader();
      reader.onload = async () => {
        const arrayBuffer = reader.result as ArrayBuffer;
        const pdfDoc = await PDFDocument.load(arrayBuffer);
        const newPdf = await PDFDocument.create();

        const sortedPages = [...state.selectedPages].sort((a, b) => a - b);
        for (const pageNum of sortedPages) {
          const [copiedPage] = await newPdf.copyPages(pdfDoc, [pageNum - 1]);
          newPdf.addPage(copiedPage);
        }

        const pdfBytes = await newPdf.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'split.pdf';
        link.click();
      };
      reader.readAsArrayBuffer(state.pdfFile);
    }
  };

  return (
    <div className="flex justify-end p-4 bg-white shadow rounded-b-lg">
      <button
        onClick={handleDownload}
        disabled={state.selectedPages.length === 0}
        className="px-4 py-2 bg-blue-500 text-white rounded-md disabled:bg-gray-400"
      >
        Download Selected Pages
      </button>
    </div>
  );
};

export default Toolbar;
