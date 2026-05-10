import { useState, useRef, useEffect, useMemo } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Send, Loader2 } from 'lucide-react';
import { sendChatMessage, isLiveChatAvailable } from '../utils/chatbot/chat-service';
import { getSupabaseChatContext } from '../utils/supabase/api';
import { toast } from 'sonner';

interface ChatBotProps {
  onClose?: () => void;
}

interface UIMessage {
  type: 'user' | 'assistant';
  content: string;
}

export const ChatBot = ({ onClose }: ChatBotProps) => {
  const [messages, setMessages] = useState<UIMessage[]>([
    {
      type: 'assistant',
      content:
        'Hello! 👋 I\'m the Barangay Health Worker Assistant. I can help answer questions about health services, programs, child health, maternal health, and community health initiatives. Ask me anything!',
    },
  ]);

  const [input, setInput] = useState('');
  const [knowledgeContext, setKnowledgeContext] = useState('');
  const [supabaseError, setSupabaseError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const liveChatEnabled = useMemo(() => isLiveChatAvailable(), []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const buildConversation = (currentMessages: UIMessage[]) => {
    return currentMessages
      .filter((message) => message.type !== 'suggestions')
      .map((message) => ({
        role: message.type,
        content: message.content,
      }));
  };

  const loadSupabaseContext = async () => {
    try {
      setSupabaseError(null);
      const context = await getSupabaseChatContext();
      setKnowledgeContext(context);
    } catch (error: any) {
      console.error('Failed to load Supabase context:', error);
      setKnowledgeContext('');
      setSupabaseError(error?.message || 'Unable to load Supabase data.');
    }
  };

  useEffect(() => {
    loadSupabaseContext();
  }, []);

  const processQuery = async (query: string) => {
    if (!query.trim()) return;

    const userMessage: UIMessage = { type: 'user', content: query };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const reply = await sendChatMessage(
        buildConversation([...messages, userMessage]),
        knowledgeContext
      );
      setMessages((prev) => [...prev, { type: 'assistant', content: reply }]);
    } catch (error) {
      console.error('Chat error:', error);
      const message = error instanceof Error ? error.message : String(error);
      const isCorsIssue = /failed to fetch|cors|blocked/i.test(message);
      toast.error(
        isCorsIssue
          ? 'Unable to contact AskJune from the browser. This app needs a backend proxy or server-side request.'
          : 'Failed to get response from AskJune. Please check your API key and try again.'
      );
      setMessages((prev) => [...prev, {
        type: 'assistant',
        content: isCorsIssue
          ? 'Sorry, I cannot reach AskJune from the browser right now. A backend proxy is required to make this request.'
          : 'Sorry, I\'m unable to respond right now. Please check your AskJune API key configuration and try again.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async () => {
    await processQuery(input);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card className="w-full h-full flex flex-col shadow-lg overflow-hidden">
      <CardHeader className="border-b pb-3 bg-white flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Health Services Assistant</CardTitle>
          {onClose && (
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 font-bold text-xl"
            >
              ×
            </button>
          )}
        </div>
        <p className="mt-1 text-xs text-gray-500">
          {liveChatEnabled
            ? `AskJune AI enabled.`
            : 'AskJune API key not configured. Please set VITE_ASKJUNE_API_KEY in .env.local'}
        </p>
      </CardHeader>

      {supabaseError && (
        <div className="border-b bg-slate-50 px-4 py-3">
          <p className="text-xs text-red-600">{supabaseError}</p>
        </div>
      )}

      <CardContent className="flex-1 flex flex-col gap-4 p-4 overflow-hidden">
        <div className="flex-1 overflow-y-auto pr-4">
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div key={index} className="space-y-2">
                <div
                  className={`flex ${
                    message.type === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-4 py-2 ${
                      message.type === 'user'
                        ? 'bg-blue-500 text-white rounded-br-none'
                        : 'bg-gray-200 text-gray-900 rounded-bl-none'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-200 text-gray-900 rounded-lg rounded-bl-none px-4 py-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </div>

        <div className="flex gap-2 border-t pt-3">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask your health question..."
            disabled={isLoading || !liveChatEnabled}
            className="flex-1"
          />
          <Button onClick={handleSendMessage} disabled={isLoading || !input.trim() || !liveChatEnabled} size="icon">
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
