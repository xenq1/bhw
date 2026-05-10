export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

const ASKJUNE_API_KEY = import.meta.env.VITE_ASKJUNE_API_KEY;

export const isLiveChatAvailable = (): boolean => {
  return Boolean(ASKJUNE_API_KEY);
};

export const getLiveChatProviderName = (): string => {
  return ASKJUNE_API_KEY ? 'AskJune' : 'Offline';
};

export const sendChatMessage = async (
  messages: ChatMessage[],
  knowledgeContext?: string
): Promise<string> => {
  if (!ASKJUNE_API_KEY) {
    throw new Error('AskJune API key not configured. Please set VITE_ASKJUNE_API_KEY in .env.local');
  }

  const client = getAskJuneClient();
  return client.sendMessage(messages, knowledgeContext);
};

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

// AskJune Client
const ASKJUNE_API_URL = import.meta.env.DEV
  ? '/api/ai/api/v1/chat/completions'
  : 'https://api.blockchain.info/ai/api/v1/chat/completions';

export class AskJuneClient {
  private apiKey: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || import.meta.env.VITE_ASKJUNE_API_KEY;
    if (!this.apiKey) {
      throw new Error('AskJune API key not found. Please set VITE_ASKJUNE_API_KEY in .env.local');
    }
  }

  async sendMessage(messages: ChatMessage[], knowledgeContext?: string): Promise<string> {
    try {
      const response = await fetch(ASKJUNE_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: 'blockchain/june',
          messages: [
            {
              role: 'system',
              content: knowledgeContext
                ? `${SYSTEM_PROMPT}\n\n${knowledgeContext}`
                : SYSTEM_PROMPT,
            },
            ...messages,
          ],
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to get response from AskJune');
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('AskJune API error:', error);
      throw error;
    }
  }
}

export const getAskJuneClient = (): AskJuneClient => {
  return new AskJuneClient();
};
