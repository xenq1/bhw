import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { ChatBot } from './ChatBot';

export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chat Bubble Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-blue-500 hover:bg-blue-600 text-white shadow-lg hover:shadow-xl transition-all flex items-center justify-center"
          title="Open Health Services Assistant"
          style={{ cursor: 'pointer', zIndex: 9999, bottom: '24px', right: '24px' }}
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            width: '384px',
            height: '500px',
            zIndex: 10000,
            boxShadow: '0 5px 40px rgba(0, 0, 0, 0.16)',
            borderRadius: '8px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <ChatBot onClose={() => setIsOpen(false)} />
        </div>
      )}
    </>
  );
};
