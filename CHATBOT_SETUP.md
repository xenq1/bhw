# Chatbot Setup Guide

## Overview
The chatbot is an AI-powered assistant that provides responses about health services, programs, child health, maternal health, and community health initiatives using AskJune AI.

## Configuration

### AskJune API Required
The chatbot exclusively uses AskJune AI for responses. No other providers or local fallback are supported.

### API Key Setup
Create a `.env.local` file in the project root and add your AskJune API key:

```env
VITE_ASKJUNE_API_KEY=your_askjune_api_key_here
```

### Fallback Behavior
If no API key is configured, the chatbot will be disabled and show an error message. There is no local Q&A fallback.

## How to Use AskJune AI API

### Getting Started
1. Visit https://askjune.ai/platform and sign in
2. Generate an API key from your dashboard
3. Add the key to your `.env.local` file as shown above

### API Details
- **Endpoint**: `https://api.blockchain.info/ai/api/v1/chat/completions`
- **Method**: POST
- **Authentication**: `Authorization: Bearer <your-api-key>`
- **Model**: `blockchain/june`
- **Content-Type**: `application/json`

> Important: The June API does not allow direct browser requests from a static frontend due to CORS restrictions. Use a backend proxy or server-side endpoint in production.

### Example Request
```json
{
  "model": "blockchain/june",
  "messages": [
    {"role": "system", "content": "You are a helpful health assistant."},
    {"role": "user", "content": "What are common childhood vaccinations?"}
  ]
}
```

### Features
- Chat completions with conversation history
- Health-focused system prompts
- Error handling for API failures
- Automatic retry logic

### Documentation
Full API documentation: https://askjune.ai/docs

### Running the Application
```bash
npm run dev
```

The chatbot will automatically be available once the app is running.

## Features

### Floating Widget
- **Location**: Bottom-right corner of any page
- **Trigger**: Click the blue chat bubble icon to open
- **Close**: Click the × button to close the chat window
- **Size**: Fixed 384px width × 500px height for optimal UX

### Chat Functionality
- **Live AI responses**: Powered by AskJune AI for intelligent, contextual answers
- **Health domain context**: Specialized in barangay health services and programs
- **Conversation history**: Maintains context across multiple messages
- **Provides information about:**
  - Health services and programs
  - Child health and nutrition
  - Maternal health
  - Family planning
  - Preventive care
  - Community health initiatives

### Message Features
- Press **Enter** to send a message
- Shift+Enter for multi-line messages
- Auto-scroll to latest message
- Loading indicator while processing
- Click suggested questions to quickly navigate topics

## System Prompt & Knowledge Base
The chatbot uses a local Q&A database with predefined answers. The knowledge base covers:
- Child health and development
- Maternal and reproductive health
- Immunization programs
- Nutrition and feeding practices
- General health services

You can expand the Q&A database by editing [qa-data.ts](src/utils/chatbot/qa-data.ts).

## Customization

### Add More Q&A Items
Edit [qa-data.ts](src/utils/chatbot/qa-data.ts) and add new items to the `QA_DATABASE`:

```typescript
{
  id: 'your-id',
  category: 'child-health', // or other categories
  question: 'Your question here',
  answer: 'Your answer here',
  suggestedFollowUps: ['Related question 1', 'Related question 2']
}
```

### Change Response Language
All responses can be edited directly in the [qa-data.ts](src/utils/chatbot/qa-data.ts) file to support different languages.

### Improve Search Matching
The `searchQA` function uses keyword matching. Edit it in [qa-data.ts](src/utils/chatbot/qa-data.ts) to improve search accuracy.

## Troubleshooting

### Chatbot not appearing?
- Verify the app is running with `npm run dev`
- Check browser console (F12) for any errors
- Clear browser cache and reload

### No response to my question?
- This is normal if the question doesn't match database entries
- The chatbot searches for keyword matches
- Try rephrasing your question or click a suggested question

### I want to expand the Q&A database?
- Edit [qa-data.ts](src/utils/chatbot/qa-data.ts)
- Add new `QAItem` objects to the `QA_DATABASE` array
- The search function automatically indexes new items

### How do I change suggested questions?
- Update the `getSuggestedQuestions()` function in [qa-data.ts](src/utils/chatbot/qa-data.ts)
- This function returns sample questions shown to users

## File Structure
```
src/
├── components/
│   ├── ChatBot.tsx          # Main chat interface component
│   ├── ChatWidget.tsx       # Floating widget wrapper
├── utils/
│   └── chatbot/
│       └── qa-data.ts       # Q&A database and search logic
└── .env.local               # (Not required for local Q&A)
```

## Advantages of Local Q&A
- ✅ **No API costs** - Completely free
- ✅ **Instant responses** - No network latency
- ✅ **No internet required** - Works offline
- ✅ **Full control** - Easy to customize responses
- ✅ **Privacy** - No data sent to external servers

## Limitations
- ⚠️ Limited to predefined Q&A items
- ⚠️ Cannot handle complex conversational queries
- ⚠️ Requires manual updates to add new topics

## Support
For improvements to the Q&A database or search functionality:
- Edit [qa-data.ts](src/utils/chatbot/qa-data.ts) to add more questions
- Customize the `searchQA()` function to improve matching accuracy

