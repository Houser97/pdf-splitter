import React, { useContext, useEffect, useState } from 'react';
import { PDFContext } from '../context/PDFContext';
import { PDFDocument } from 'pdf-lib';
import PageThumbnail from './PageThumbnail';

const PDFViewer: React.FC = () => {
  const { state, dispatch } = useContext(PDFContext);
  const [numPages, setNumPages] = useState<number>(0);

  useEffect(() => {
    if (state.pdfFile) {
      const reader = new FileReader();
      reader.onload = async () => {
        const arrayBuffer = reader.result as ArrayBuffer;
        const pdfDoc = await PDFDocument.load(arrayBuffer);
        setNumPages(pdfDoc.getPageCount());
      };
      reader.readAsArrayBuffer(state.pdfFile);
    } else {
      setNumPages(0);
    }
  }, [state.pdfFile]);

  const handlePageClick = (pageNumber: number) => {
    dispatch({ type: 'TOGGLE_PAGE_SELECTION', payload: pageNumber });
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {Array.from({ length: numPages }, (_, i) => i + 1).map((pageNumber) => (
        <PageThumbnail
          key={pageNumber}
          pageNumber={pageNumber}
          onClick={() => handlePageClick(pageNumber)}
          isSelected={state.selectedPages.includes(pageNumber)}
        />
      ))}
    </div>
  );
};

export default PDFViewer;
