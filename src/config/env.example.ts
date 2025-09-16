// AI Service Configuration
// Copy this file to env.ts and fill in your API credentials

export const ENV_CONFIG = {
  // OpenAI Configuration
  AI_API_ENDPOINT: 'https://api.openai.com/v1/chat/completions',
  AI_API_KEY: 'your_openai_api_key_here',
  
  // Alternative endpoints:
  // Anthropic Claude: 'https://api.anthropic.com/v1/messages'
  // Google Gemini: 'https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent'
  
  // Application Settings
  MAX_FILE_SIZE: '50MB',
  SUPPORTED_FORMATS: ['pdf', 'ppt', 'pptx'] as const,
  
  // Development settings
  ENABLE_MOCK_AI: true, // Set to false when using real AI API
  MOCK_DELAY_MS: 1200,
};
