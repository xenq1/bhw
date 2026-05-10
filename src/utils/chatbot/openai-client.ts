const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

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

export class OpenAIClient {
  private apiKey: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || import.meta.env.VITE_OPENAI_API_KEY;
    if (!this.apiKey) {
      throw new Error('OpenAI API key not found. Please set VITE_OPENAI_API_KEY in .env.local');
    }
  }

  async sendMessage(messages: ChatMessage[]): Promise<string> {
    try {
      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages,
          ],
          temperature: 0.7,
          max_tokens: 500,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to get response from OpenAI');
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API error:', error);
      throw error;
    }
  }
}

export const getOpenAIClient = (): OpenAIClient => {
  return new OpenAIClient();
};
