import React, { useState, useCallback } from 'react';
import styled from 'styled-components';
import { FileUpload } from './components/FileUpload';
import { PDFViewer } from './components/PDFViewer';
import { AIResponse } from './components/AIResponse';
import { GlobalStyle } from './styles/GlobalStyle';
import { aiService } from './services/aiService';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 1rem 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);

  @media (max-width: 768px) {
    padding: 0.75rem 1rem;
  }
`;

const Title = styled.h1`
  color: white;
  margin: 0;
  font-size: 1.8rem;
  font-weight: 600;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 1.4rem;
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;
  }
`;

const MainContent = styled.main`
  flex: 1;
  display: flex;
  gap: 1rem;
  padding: 1rem;
  max-height: calc(100vh - 80px);

  @media (max-width: 1024px) {
    flex-direction: column;
    max-height: none;
    min-height: calc(100vh - 80px);
  }

  @media (max-width: 768px) {
    padding: 0.5rem;
    gap: 0.5rem;
  }
`;

const LeftPanel = styled.div`
  flex: 2;
  display: flex;
  flex-direction: column;
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  min-height: 500px;

  @media (max-width: 1024px) {
    flex: none;
    min-height: 60vh;
  }

  @media (max-width: 768px) {
    border-radius: 8px;
    min-height: 50vh;
  }
`;

const RightPanel = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 300px;

  @media (max-width: 1024px) {
    flex: none;
    min-width: auto;
  }

  @media (max-width: 768px) {
    gap: 0.5rem;
  }
`;

export interface SelectedText {
  text: string;
  pageNumber: number;
  position: { x: number; y: number };
}

function App() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [selectedText, setSelectedText] = useState<SelectedText | null>(null);
  const [aiResponse, setAiResponse] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = useCallback((file: File) => {
    setUploadedFile(file);
    setSelectedText(null);
    setAiResponse('');
  }, []);

  const handleTextSelection = useCallback(async (selection: SelectedText) => {
    setSelectedText(selection);
    setIsAnalyzing(true);
    
    try {
      const result = await aiService.analyzeText(selection.text, {
        context: `Page ${selection.pageNumber} of uploaded document`
      });
      
      setAiResponse(result.response);
    } catch (error) {
      console.error('AI analysis error:', error);
      setAiResponse('Sorry, there was an error analyzing the selected text. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  return (
    <AppContainer>
      <GlobalStyle />
      <Header>
        <Title>AI-Powered PDF Reading Assistant</Title>
      </Header>
      <MainContent>
        <LeftPanel>
          {!uploadedFile ? (
            <FileUpload onFileUpload={handleFileUpload} />
          ) : (
            <PDFViewer 
              file={uploadedFile} 
              onTextSelection={handleTextSelection}
              selectedText={selectedText}
            />
          )}
        </LeftPanel>
        <RightPanel>
          <AIResponse 
            response={aiResponse}
            selectedText={selectedText?.text || ''}
            isLoading={isAnalyzing}
          />
        </RightPanel>
      </MainContent>
    </AppContainer>
  );
}

export default App;