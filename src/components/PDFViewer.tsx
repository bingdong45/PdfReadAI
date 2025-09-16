import React, { useState, useCallback, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import styled from 'styled-components';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCw } from 'lucide-react';
import type { SelectedText } from '../App';

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const ViewerContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100%;
`;

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
`;

const ToolbarGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ToolbarButton = styled.button`
  padding: 0.5rem;
  border-radius: 6px;
  background: white;
  border: 1px solid #d1d5db;
  color: #374151;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: #f3f4f6;
    border-color: #9ca3af;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const PageInfo = styled.span`
  font-size: 0.9rem;
  color: #6b7280;
  margin: 0 1rem;
`;

const ZoomInfo = styled.span`
  font-size: 0.9rem;
  color: #6b7280;
  min-width: 50px;
  text-align: center;
`;

const DocumentContainer = styled.div`
  flex: 1;
  overflow: auto;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 1rem;
  background: #f1f5f9;
`;

const PageContainer = styled.div`
  position: relative;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border-radius: 8px;
  overflow: hidden;
  background: white;
`;

const SelectionOverlay = styled.div<{ isVisible: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  opacity: ${props => props.isVisible ? 1 : 0};
  transition: opacity 0.2s ease;
`;

const LoadingContainer = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  color: #6b7280;
`;

const ErrorContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #ef4444;
  text-align: center;
  padding: 2rem;
`;

interface PDFViewerProps {
  file: File;
  onTextSelection: (selection: SelectedText) => void;
  selectedText: SelectedText | null;
}

export const PDFViewer: React.FC<PDFViewerProps> = ({ 
  file, 
  onTextSelection, 
  selectedText 
}) => {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.2);
  const [rotation, setRotation] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  
  const pageRef = useRef<HTMLDivElement>(null);

  const onDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setIsLoading(false);
    setError('');
  }, []);

  const onDocumentLoadError = useCallback((error: Error) => {
    setError('Failed to load PDF. Please try a different file.');
    setIsLoading(false);
    console.error('PDF loading error:', error);
  }, []);

  const handleTextSelection = useCallback(() => {
    const selection = window.getSelection();
    if (selection && selection.toString().trim().length > 0) {
      const selectedText = selection.toString().trim();
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      
      onTextSelection({
        text: selectedText,
        pageNumber,
        position: { x: rect.left, y: rect.top }
      });
    }
  }, [pageNumber, onTextSelection]);

  const goToPrevPage = () => {
    setPageNumber(prev => Math.max(1, prev - 1));
  };

  const goToNextPage = () => {
    setPageNumber(prev => Math.min(numPages, prev + 1));
  };

  const zoomIn = () => {
    setScale(prev => Math.min(3, prev + 0.2));
  };

  const zoomOut = () => {
    setScale(prev => Math.max(0.5, prev - 0.2));
  };

  const rotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  if (error) {
    return (
      <ErrorContainer>
        <h3>Error Loading Document</h3>
        <p>{error}</p>
      </ErrorContainer>
    );
  }

  return (
    <ViewerContainer>
      <Toolbar>
        <ToolbarGroup>
          <ToolbarButton onClick={goToPrevPage} disabled={pageNumber <= 1}>
            <ChevronLeft size={20} />
          </ToolbarButton>
          <PageInfo>
            Page {pageNumber} of {numPages || '?'}
          </PageInfo>
          <ToolbarButton onClick={goToNextPage} disabled={pageNumber >= numPages}>
            <ChevronRight size={20} />
          </ToolbarButton>
        </ToolbarGroup>

        <ToolbarGroup>
          <ToolbarButton onClick={zoomOut} disabled={scale <= 0.5}>
            <ZoomOut size={20} />
          </ToolbarButton>
          <ZoomInfo>{Math.round(scale * 100)}%</ZoomInfo>
          <ToolbarButton onClick={zoomIn} disabled={scale >= 3}>
            <ZoomIn size={20} />
          </ToolbarButton>
          <ToolbarButton onClick={rotate}>
            <RotateCw size={20} />
          </ToolbarButton>
        </ToolbarGroup>
      </Toolbar>

      <DocumentContainer>
        {isLoading ? (
          <LoadingContainer>Loading document...</LoadingContainer>
        ) : (
          <Document
            file={file}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={<LoadingContainer>Loading document...</LoadingContainer>}
          >
            <PageContainer ref={pageRef}>
              <Page
                pageNumber={pageNumber}
                scale={scale}
                rotate={rotation}
                onMouseUp={handleTextSelection}
                renderTextLayer={true}
                renderAnnotationLayer={false}
              />
              <SelectionOverlay isVisible={!!selectedText} />
            </PageContainer>
          </Document>
        )}
      </DocumentContainer>
    </ViewerContainer>
  );
};
