# AI-Powered PDF Reading Assistant

A web-based reading comprehension tool that transforms complex documents into accessible, interactive learning experiences. Upload PDF or PowerPoint files and get instant AI-powered explanations or simplifications of any selected text.

![Demo Screenshot]
<img width="1512" height="841" alt="image" src="https://github.com/user-attachments/assets/f5890dbf-65e3-45f8-961a-5b47e416751c" />


## 🌟 Features

### Core Functionality
- **Document Upload**: Drag-and-drop interface supporting PDF and PPT/PPTX files
- **Interactive Text Selection**: Click and highlight any sentence or phrase within documents
- **Smart AI Analysis**: Automatically determines whether selected text needs simplification or elaboration
- **Real-time Processing**: Instant AI responses without page refreshes
- **Clean Reading Interface**: Distraction-free document viewer optimized for comprehension

### AI Modes
- **Simplification**: For complex jargon, technical terms, or dense academic language
- **Elaboration**: For concepts that need more background context or examples
- **Auto-Detection**: Intelligent analysis to determine the best response type

### User Experience
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Beautiful gradient backgrounds and smooth animations
- **Accessibility**: Screen reader friendly and keyboard navigation support
- **Fast Performance**: Optimized PDF rendering and text processing

## 🎯 Use Cases

- **Students**: Studying complex academic papers, textbooks, or research documents
- **Professionals**: Reading technical documentation, reports, or industry publications
- **Non-native Speakers**: Understanding difficult English texts with contextual help
- **Legal/Medical**: Parsing dense legal contracts or medical literature
- **Researchers**: Getting quick explanations of unfamiliar concepts across disciplines

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pdf-read-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure AI Service (Optional)**
   ```bash
   # Copy the example configuration
   cp src/config/env.example.ts src/config/env.ts
   
   # Edit the configuration file with your AI API credentials
   # The app works with mock AI responses by default
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000` to use the application

## 🔧 Configuration

### AI Service Setup

The application supports multiple AI providers:

#### OpenAI GPT
```typescript
// In src/config/env.ts
export const ENV_CONFIG = {
  AI_API_ENDPOINT: 'https://api.openai.com/v1/chat/completions',
  AI_API_KEY: 'your_openai_api_key_here',
  ENABLE_MOCK_AI: false,
};
```

#### Anthropic Claude
```typescript
// In src/config/env.ts
export const ENV_CONFIG = {
  AI_API_ENDPOINT: 'https://api.anthropic.com/v1/messages',
  AI_API_KEY: 'your_anthropic_api_key_here',
  ENABLE_MOCK_AI: false,
};
```

#### Mock AI (Default)
The application includes sophisticated mock AI responses for development and demonstration:
```typescript
// In src/config/env.ts
export const ENV_CONFIG = {
  ENABLE_MOCK_AI: true,
  MOCK_DELAY_MS: 1200,
};
```

### Environment Variables

You can also use environment variables:
```bash
# Create a .env file in the project root
REACT_APP_AI_API_ENDPOINT=your_api_endpoint
REACT_APP_AI_API_KEY=your_api_key
REACT_APP_MAX_FILE_SIZE=50MB
```

## 🏗️ Architecture

### Frontend Stack
- **React 18** with TypeScript for type safety
- **Styled Components** for CSS-in-JS styling
- **React-PDF** for document rendering
- **React-Dropzone** for file upload handling
- **Lucide React** for modern icons

### Key Components

```
src/
├── components/
│   ├── FileUpload.tsx      # Drag-and-drop file upload
│   ├── PDFViewer.tsx       # PDF rendering and text selection
│   └── AIResponse.tsx      # AI analysis display
├── services/
│   └── aiService.ts        # AI integration and mock responses
├── styles/
│   └── GlobalStyle.ts      # Global CSS styles
└── config/
    └── env.ts              # Configuration settings
```

### AI Service Architecture

The `aiService` provides:
- **Text Complexity Analysis**: Determines if text needs simplification or elaboration
- **Mock AI Responses**: Sophisticated placeholder responses for development
- **Real AI Integration**: Easy integration with OpenAI, Claude, or other providers
- **Error Handling**: Graceful fallbacks when AI services are unavailable

## 📱 Usage Guide

### 1. Upload a Document
- Drag and drop a PDF or PowerPoint file onto the upload area
- Or click to browse and select a file
- Supported formats: PDF, PPT, PPTX (up to 50MB)

### 2. Navigate the Document
- Use the toolbar controls to navigate pages
- Zoom in/out for better readability
- Rotate pages if needed

### 3. Select Text for Analysis
- Highlight any text by clicking and dragging
- The AI will automatically analyze the selected text
- Get either simplification or elaboration based on complexity

### 4. Review AI Responses
- Responses appear in the right panel instantly
- **Simplified** responses break down complex language
- **Context** responses provide additional background information

## 🎨 Customization

### Styling
The application uses styled-components for easy customization:

```typescript
// Modify colors in src/App.tsx
const AppContainer = styled.div`
  background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
`;
```

### AI Response Types
Customize AI analysis in `src/services/aiService.ts`:

```typescript
// Add new complexity indicators
const complexityIndicators = {
  // Add your custom patterns
  customTerms: /\b(your|custom|terms)\b/gi,
};
```

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Generate coverage report
npm test -- --coverage
```

### Manual Testing Checklist
- [ ] File upload works with PDF and PPT files
- [ ] Text selection triggers AI analysis
- [ ] Responsive design works on mobile
- [ ] Error handling for invalid files
- [ ] AI responses are contextually appropriate

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

### Deploy to Netlify
```bash
npm run build
# Upload the build folder to Netlify
```

### Environment Variables for Production
Set these in your hosting platform:
- `REACT_APP_AI_API_ENDPOINT`
- `REACT_APP_AI_API_KEY`
- `REACT_APP_MAX_FILE_SIZE`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Use TypeScript for all new code
- Follow the existing code style and patterns
- Add tests for new features
- Update documentation for API changes

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React-PDF](https://github.com/wojtekmaj/react-pdf) for PDF rendering
- [PDF.js](https://github.com/mozilla/pdf.js) for PDF parsing
- [Lucide](https://lucide.dev/) for beautiful icons
- [Styled Components](https://styled-components.com/) for CSS-in-JS

## 📞 Support

For support, email support@example.com or open an issue on GitHub.

## 🗺️ Roadmap

### Upcoming Features
- [ ] PowerPoint text extraction and analysis
- [ ] Export analyzed content to various formats
- [ ] Multi-language support
- [ ] Collaborative reading sessions
- [ ] Advanced AI model selection
- [ ] Offline reading mode
- [ ] Integration with note-taking apps
- [ ] Custom AI prompt templates

### Version History
- **v1.0.0** - Initial release with PDF support and AI analysis
- **v0.9.0** - Beta release with core functionality
- **v0.8.0** - Alpha release for testing

---

**Made with ❤️ for better reading comprehension**
