
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { MessageCircle, Send, X, Minimize2 } from 'lucide-react';

const AiChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your AI assistant. How can I help you with your jewellery needs today?", sender: 'bot' }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage = { id: Date.now(), text: inputMessage, sender: 'user' };
      setMessages(prev => [...prev, newMessage]);
      
      // Simulate bot response
      setTimeout(() => {
        const botResponse = { 
          id: Date.now() + 1, 
          text: "Thank you for your message! Our team will assist you with your jewellery requirements. For immediate assistance, please call us at 7893013473.", 
          sender: 'bot' 
        };
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
      
      setInputMessage('');
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setIsMinimized(false);
  };

  const minimizeChat = () => {
    setIsMinimized(!isMinimized);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            onClick={toggleChat}
            className="bg-royal-red hover:bg-royal-red/90 text-white rounded-full w-14 h-14 shadow-lg"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed bottom-6 right-6 z-50 bg-white rounded-lg shadow-2xl border border-royal-gold/20 ${isMinimized ? 'h-14' : 'h-96'} w-80 transition-all duration-300`}>
          {/* Chat Header */}
          <div className="bg-royal-red text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="font-inter font-semibold">AI Assistant</h3>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={minimizeChat}
                className="text-white hover:bg-royal-red/80 p-1 h-auto"
              >
                <Minimize2 className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleChat}
                className="text-white hover:bg-royal-red/80 p-1 h-auto"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Chat Content */}
          {!isMinimized && (
            <>
              {/* Messages */}
              <div className="h-64 overflow-y-auto p-4 space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-3 py-2 rounded-lg font-inter text-sm ${
                        message.sender === 'user'
                          ? 'bg-royal-red text-white'
                          : 'bg-royal-cream text-royal-gray'
                      }`}
                    >
                      {message.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-royal-gold/20">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type your message..."
                    className="flex-1 px-3 py-2 border border-royal-gold/20 rounded-lg font-inter text-sm focus:outline-none focus:ring-2 focus:ring-royal-red"
                  />
                  <Button
                    onClick={handleSendMessage}
                    size="sm"
                    className="bg-royal-red hover:bg-royal-red/90 text-white"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default AiChatbot;
