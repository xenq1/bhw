const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

const SYSTEM_PROMPT = `You are a helpful assistant for the Barangay Health Worker Services E-System. 
You provide information about:
- Health services and programs available in the barangay
- Child health and nutrition services
- Maternal health information
- Family planning and health education
- Preventive care and health checkups
- Community health initiatives

You are knowledgeable about barangay health services, health programs, child welfare, and maternal health. 
You should provide accurate, helpful health information while always recommending users to consult with 
actual health workers or medical professionals for serious concerns.

Keep responses concise, friendly, and in simple language that community members can understand.
If you don't have enough information to answer a question accurately, direct the user to consult with 
the Barangay Health Workers directly.`;

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export class GeminiClient {
  private apiKey: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || import.meta.env.VITE_GEMINI_API_KEY;
    if (!this.apiKey) {
      throw new Error('Gemini API key not found. Please set VITE_GEMINI_API_KEY in .env.local');
    }
  }

  async sendMessage(messages: ChatMessage[]): Promise<string> {
    try {
      // Prepare the conversation history for Gemini
      // Add system prompt as the first message from the model
      const contents = messages.map((msg) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      }));

      const response = await fetch(`${GEMINI_API_URL}?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{
              text: SYSTEM_PROMPT
            }]
          },
          contents: contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 500,
          },
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(
          error.error?.message || error.errors?.[0]?.message || 'Failed to get response from Gemini'
        );
      }

      const data = await response.json();
      
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        return data.candidates[0].content.parts[0].text;
      }
      
      throw new Error('No response received from Gemini API');
    } catch (error) {
      console.error('Gemini API error:', error);
      throw error;
    }
  }
}

export const getGeminiClient = (): GeminiClient => {
  return new GeminiClient();
};
