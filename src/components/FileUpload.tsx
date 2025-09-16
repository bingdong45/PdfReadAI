import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import styled from 'styled-components';
import { Upload, FileText, Presentation } from 'lucide-react';

const UploadContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
`;

const DropzoneArea = styled.div<{ isDragActive: boolean; isDragReject: boolean }>`
  width: 100%;
  max-width: 500px;
  height: 300px;
  border: 3px dashed ${props => 
    props.isDragReject ? '#ef4444' : 
    props.isDragActive ? '#4f46e5' : '#d1d5db'
  };
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  background: ${props => 
    props.isDragReject ? '#fef2f2' : 
    props.isDragActive ? '#f0f9ff' : '#fafafa'
  };

  &:hover {
    border-color: #4f46e5;
    background: #f0f9ff;
  }
`;

const UploadIcon = styled(Upload)<{ isDragActive: boolean }>`
  width: 48px;
  height: 48px;
  color: ${props => props.isDragActive ? '#4f46e5' : '#9ca3af'};
  transition: color 0.2s ease;
`;

const UploadTitle = styled.h2`
  font-size: 1.5rem;
  color: #374151;
  margin: 0;
`;

const UploadSubtitle = styled.p`
  color: #6b7280;
  margin: 0;
  font-size: 1rem;
`;

const SupportedFormats = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  align-items: center;
`;

const FormatItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: #f3f4f6;
  border-radius: 8px;
  font-size: 0.9rem;
  color: #374151;
`;

const ErrorMessage = styled.div`
  color: #ef4444;
  font-size: 0.9rem;
  margin-top: 0.5rem;
`;

interface FileUploadProps {
  onFileUpload: (file: File) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload }) => {
  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    if (acceptedFiles.length > 0) {
      onFileUpload(acceptedFiles[0]);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive, isDragReject, fileRejections } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.ms-powerpoint': ['.ppt'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx']
    },
    maxFiles: 1,
    multiple: false
  });

  const hasErrors = fileRejections.length > 0;

  return (
    <UploadContainer>
      <DropzoneArea 
        {...getRootProps()} 
        isDragActive={isDragActive}
        isDragReject={isDragReject || hasErrors}
      >
        <input {...getInputProps()} />
        <UploadIcon isDragActive={isDragActive} />
        
        {isDragActive ? (
          <>
            <UploadTitle>Drop your document here</UploadTitle>
            <UploadSubtitle>Release to upload</UploadSubtitle>
          </>
        ) : (
          <>
            <UploadTitle>Upload Your Document</UploadTitle>
            <UploadSubtitle>
              Drag and drop your PDF or PowerPoint file here, or click to browse
            </UploadSubtitle>
          </>
        )}
        
        <SupportedFormats>
          <FormatItem>
            <FileText size={16} />
            PDF
          </FormatItem>
          <FormatItem>
            <Presentation size={16} />
            PPT/PPTX
          </FormatItem>
        </SupportedFormats>
        
        {hasErrors && (
          <ErrorMessage>
            {fileRejections[0]?.errors[0]?.message || 'Invalid file type. Please upload a PDF or PowerPoint file.'}
          </ErrorMessage>
        )}
      </DropzoneArea>
    </UploadContainer>
  );
};
