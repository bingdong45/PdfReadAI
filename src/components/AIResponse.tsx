import React from 'react';
import styled from 'styled-components';
import { Brain, Lightbulb, BookOpen, Loader2 } from 'lucide-react';

const ResponseContainer = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: fit-content;
  max-height: 600px;
`;

const ResponseHeader = styled.div`
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  color: white;
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ResponseTitle = styled.h3`
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
`;

const ResponseContent = styled.div`
  padding: 1.5rem;
  flex: 1;
  overflow-y: auto;
`;

const SelectedTextSection = styled.div`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
`;

const SelectedTextLabel = styled.div`
  font-size: 0.8rem;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const SelectedTextContent = styled.div`
  font-style: italic;
  color: #374151;
  line-height: 1.5;
  border-left: 3px solid #4f46e5;
  padding-left: 0.75rem;
`;

const AIResponseSection = styled.div`
  color: #374151;
  line-height: 1.6;
`;

const LoadingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #6b7280;
  font-style: italic;
`;

const LoadingSpinner = styled(Loader2)`
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const EmptyState = styled.div`
  text-align: center;
  color: #9ca3af;
  padding: 2rem 1rem;
`;

const EmptyStateIcon = styled.div`
  margin-bottom: 1rem;
  opacity: 0.5;
`;

const EmptyStateTitle = styled.h4`
  margin: 0 0 0.5rem 0;
  font-weight: 500;
`;

const EmptyStateText = styled.p`
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
`;

const ResponseText = styled.div`
  strong {
    color: #4f46e5;
    font-weight: 600;
  }
`;

interface AIResponseProps {
  response: string;
  selectedText: string;
  isLoading: boolean;
}

export const AIResponse: React.FC<AIResponseProps> = ({ 
  response, 
  selectedText, 
  isLoading 
}) => {
  const getResponseIcon = () => {
    if (response.includes('Simplified:')) {
      return <Lightbulb size={20} />;
    } else if (response.includes('More Context:')) {
      return <BookOpen size={20} />;
    }
    return <Brain size={20} />;
  };

  const getResponseTitle = () => {
    if (response.includes('Simplified:')) {
      return 'AI Simplification';
    } else if (response.includes('More Context:')) {
      return 'AI Context';
    }
    return 'AI Analysis';
  };

  return (
    <ResponseContainer>
      <ResponseHeader>
        {getResponseIcon()}
        <ResponseTitle>{getResponseTitle()}</ResponseTitle>
      </ResponseHeader>
      
      <ResponseContent>
        {!selectedText && !isLoading ? (
          <EmptyState>
            <EmptyStateIcon>
              <Brain size={48} />
            </EmptyStateIcon>
            <EmptyStateTitle>Select Text to Analyze</EmptyStateTitle>
            <EmptyStateText>
              Highlight any text in the document to get instant AI-powered 
              explanations, simplifications, or additional context.
            </EmptyStateText>
          </EmptyState>
        ) : (
          <>
            {selectedText && (
              <SelectedTextSection>
                <SelectedTextLabel>Selected Text</SelectedTextLabel>
                <SelectedTextContent>
                  "{selectedText}"
                </SelectedTextContent>
              </SelectedTextSection>
            )}
            
            <AIResponseSection>
              {isLoading ? (
                <LoadingContainer>
                  <LoadingSpinner size={20} />
                  Analyzing selected text...
                </LoadingContainer>
              ) : response ? (
                <ResponseText 
                  dangerouslySetInnerHTML={{ 
                    __html: response.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
                  }} 
                />
              ) : null}
            </AIResponseSection>
          </>
        )}
      </ResponseContent>
    </ResponseContainer>
  );
};
