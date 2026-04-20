import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Minus, Maximize2 } from 'lucide-react';
import { chatWithAI } from '../lib/chatApi';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! I am Dharmy, your wellness assistant at Dharma Nutrition Clinic. I can help answer questions about our products. How can I help you?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { role: 'user', content: inputValue };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await chatWithAI(updatedMessages);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please try again.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="sh-ai-fixed sh-ai-bottom-6 sh-ai-right-6 sh-ai-z-50 sh-ai-font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="sh-ai-mb-4 sh-ai-w-80 sm:sh-ai-w-96 sh-ai-h-[500px] sh-ai-bg-white sh-ai-rounded-2xl sh-ai-shadow-2xl sh-ai-flex sh-ai-flex-col sh-ai-overflow-hidden sh-ai-border sh-ai-border-gray-100"
          >
            {/* Header */}
            <div className="sh-ai-p-4 sh-ai-bg-primary-600 sh-ai-text-white sh-ai-flex sh-ai-items-center sh-ai-justify-between">
              <div className="sh-ai-flex sh-ai-items-center sh-ai-gap-3">
                <div className="sh-ai-w-8 sh-ai-h-8 sh-ai-bg-white/20 sh-ai-rounded-full sh-ai-flex sh-ai-items-center sh-ai-justify-center">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <h3 className="sh-ai-font-semibold sh-ai-text-sm">Dharmy</h3>
                  <div className="sh-ai-flex sh-ai-items-center sh-ai-gap-1.5">
                    <span className="sh-ai-w-2 sh-ai-h-2 sh-ai-bg-green-400 sh-ai-rounded-full"></span>
                    <span className="sh-ai-text-[10px] sh-ai-text-white/80">Online</span>
                  </div>
                </div>
              </div>
              <div className="sh-ai-flex sh-ai-items-center sh-ai-gap-2">
                <button onClick={toggleChat} className="sh-ai-p-1.5 sh-ai-hover:bg-white/10 sh-ai-rounded-lg sh-ai-transition-colors">
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="sh-ai-flex-1 sh-ai-overflow-y-auto sh-ai-p-4 sh-ai-space-y-4 sh-ai-custom-scrollbar sh-ai-bg-gray-50/50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`sh-ai-flex ${msg.role === 'user' ? 'sh-ai-justify-end' : 'sh-ai-justify-start'}`}>
                  <div className={`sh-ai-max-w-[80%] sh-ai-p-3 sh-ai-rounded-2xl sh-ai-text-sm ${
                    msg.role === 'user' 
                      ? 'sh-ai-bg-primary-600 sh-ai-text-white sh-ai-rounded-tr-none' 
                      : 'sh-ai-bg-white sh-ai-text-gray-800 sh-ai-shadow-sm sh-ai-border sh-ai-border-gray-100 sh-ai-rounded-tl-none'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="sh-ai-flex sh-ai-justify-start">
                  <div className="sh-ai-bg-white sh-ai-p-3 sh-ai-rounded-2xl sh-ai-shadow-sm sh-ai-border sh-ai-border-gray-100 sh-ai-rounded-tl-none">
                    <div className="sh-ai-flex sh-ai-gap-1">
                      <span className="sh-ai-w-1.5 sh-ai-h-1.5 sh-ai-bg-gray-400 sh-ai-rounded-full sh-ai-animate-bounce"></span>
                      <span className="sh-ai-w-1.5 sh-ai-h-1.5 sh-ai-bg-gray-400 sh-ai-rounded-full sh-ai-animate-bounce [animation-delay:0.2s]"></span>
                      <span className="sh-ai-w-1.5 sh-ai-h-1.5 sh-ai-bg-gray-400 sh-ai-rounded-full sh-ai-animate-bounce [animation-delay:0.4s]"></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="sh-ai-p-4 sh-ai-bg-white sh-ai-border-t sh-ai-border-gray-100">
              <div className="sh-ai-relative sh-ai-flex sh-ai-items-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask a question..."
                  className="sh-ai-w-full sh-ai-pl-4 sh-ai-pr-12 sh-ai-py-3 sh-ai-bg-gray-100 sh-ai-border-none sh-ai-rounded-xl sh-ai-text-sm sh-ai-focus:ring-2 sh-ai-focus:ring-primary-500 sh-ai-transition-all"
                />
                <button 
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="sh-ai-absolute sh-ai-right-2 sh-ai-p-2 sh-ai-text-primary-600 sh-ai-hover:bg-primary-50 sh-ai-rounded-lg sh-ai-disabled:opacity-50 sh-ai-transition-all"
                >
                  <Send size={18} />
                </button>
              </div>
              <p className="sh-ai-mt-2 sh-ai-text-[10px] sh-ai-text-center sh-ai-text-gray-400">
                Powered by LFM2.5 Thinking • Free
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleChat}
        className="sh-ai-w-14 sh-ai-h-14 sh-ai-bg-primary-600 sh-ai-text-white sh-ai-rounded-full sh-ai-shadow-xl sh-ai-flex sh-ai-items-center sh-ai-justify-center sh-ai-hover:bg-primary-700 sh-ai-transition-colors"
      >
        {isOpen ? <Minus size={24} /> : <MessageCircle size={24} />}
      </motion.button>
    </div>
  );
};

export default ChatWidget;
