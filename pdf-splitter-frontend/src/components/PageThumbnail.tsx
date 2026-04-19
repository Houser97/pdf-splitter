import React, { useContext, useEffect, useRef } from 'react';
import { PDFContext } from '../context/PDFContext';
import * as pdfjsLib from 'pdfjs-dist';

// Set workerSrc to avoid issues with Vite
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;


interface PageThumbnailProps {
  pageNumber: number;
  onClick: () => void;
  isSelected: boolean;
}

const PageThumbnail: React.FC<PageThumbnailProps> = ({ pageNumber, onClick, isSelected }) => {
  const { state } = useContext(PDFContext);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (state.pdfFile && canvasRef.current) {
      const reader = new FileReader();
      reader.onload = async () => {
        const arrayBuffer = reader.result as ArrayBuffer;
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const page = await pdf.getPage(pageNumber);
        const viewport = page.getViewport({ scale: 0.5 });
        const canvas = canvasRef.current;
        if (canvas) {
          const context = canvas.getContext('2d');
          if (context) {
            canvas.height = viewport.height;
            canvas.width = viewport.width;
            const renderContext = {
              canvasContext: context,
              viewport: viewport,
            };
            page.render(renderContext);
          }
        }
      };
      reader.readAsArrayBuffer(state.pdfFile);
    }
  }, [state.pdfFile, pageNumber]);

  return (
    <div
      onClick={onClick}
      className={`cursor-pointer border-2 rounded-lg overflow-hidden ${isSelected ? 'border-blue-500' : 'border-transparent'}`}
    >
      <canvas ref={canvasRef}></canvas>
      <div className="text-center bg-gray-200 text-sm">{pageNumber}</div>
    </div>
  );
};

export default PageThumbnail;
