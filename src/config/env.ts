// AI Service Configuration
// This file contains the actual configuration for the application

export const ENV_CONFIG = {
  // AI API Configuration - using environment variables or defaults
  AI_API_ENDPOINT: process.env.REACT_APP_AI_API_ENDPOINT || '',
  AI_API_KEY: process.env.REACT_APP_AI_API_KEY || '',
  
  // Application Settings
  MAX_FILE_SIZE: process.env.REACT_APP_MAX_FILE_SIZE || '50MB',
  SUPPORTED_FORMATS: ['pdf', 'ppt', 'pptx'] as const,
  
  // Development settings
  ENABLE_MOCK_AI: true, // Set to false when using real AI API
  MOCK_DELAY_MS: 1200,
  
  // Feature flags
  ENABLE_POWERPOINT: true,
  ENABLE_TEXT_HIGHLIGHTING: true,
  ENABLE_EXPORT: false, // Future feature
};
