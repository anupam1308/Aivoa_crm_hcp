import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addChatMessage, setFormData, clearForm } from '../store/interactionSlice';
import axios from 'axios';

const ChatPanel = () => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const dispatch = useDispatch();
  const messages = useSelector((state) => state.interaction.chatMessages);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = input.trim();
    
    dispatch(addChatMessage({ sender: 'user', text: userMessage }));
    setInput('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://127.0.0.1:8000/chat/', {
        message: userMessage,
      });

      const reply = response.data;

      if (reply.type === 'action' && reply.data.action === 'FILL_FORM') {
        dispatch(setFormData(reply.data.extracted_data));
        dispatch(addChatMessage({ 
          sender: 'ai_success', 
          text: `✅ **Interaction logged successfully!** The details (HCP Name, Date, Sentiment, and Materials) have been automatically populated based on your summary.` 
        }));
      } 
      else if (reply.type === 'action' && reply.data.action === 'UPDATE_FORM_FIELD') {
        dispatch(setFormData(reply.data.update));
        dispatch(addChatMessage({ sender: 'ai_success', text: `✅ Form updated successfully.` }));
      }
      else {
        dispatch(addChatMessage({ sender: 'ai', text: reply.text }));
      }
    } catch (error) {
      dispatch(addChatMessage({ 
        sender: 'ai_error', 
        text: '❌ Error: Rate limit reached or backend is unreachable. Try again later.' 
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    dispatch(clearForm());
    // Also clear chat history if needed, but for now just clear form
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Header */}
      <div className="p-6 pb-2 bg-white flex justify-between items-start z-10">
        <div>
          <h2 className="text-[1.1rem] font-bold text-blue-600 flex items-center gap-2">
            🤖 AI Assistant
          </h2>
          <p className="text-xs text-gray-500 mt-1">Log Interaction details here via chat</p>
        </div>
        <button onClick={handleReset} className="text-xs text-gray-400 hover:text-gray-700 font-medium cursor-pointer">
          Clear Form
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 p-6 overflow-y-auto space-y-5 pb-24">
        {/* Hardcoded Welcome Bubble (matching video) */}
        <div className="flex justify-start">
          <div className="max-w-[90%] p-4 rounded-lg text-sm bg-[#e8f6f8] text-gray-800 leading-relaxed shadow-sm">
            Log interaction details here (e.g., "Met Dr. Smith, discussed Prodo-X efficacy, positive sentiment, shared brochure") or ask for help.
          </div>
        </div>

        {/* Dynamic Messages */}
        {messages.slice(1).map((msg, index) => (
          <div key={index} className={`flex justify-start`}>
            <div className={`max-w-[95%] p-4 rounded-lg text-sm leading-relaxed shadow-sm ${
              msg.sender === 'user' 
                ? 'bg-[#f4f5f7] border-l-4 border-[#0070f3] text-gray-700 font-medium' // User style (Blue left border)
              : msg.sender === 'ai_success' 
                ? 'bg-[#eefcf0] border border-green-200 text-green-800' // Success style
              : msg.sender === 'ai_error' 
                ? 'bg-red-50 border border-red-200 text-red-800' // Error style
              : 'bg-[#e8f6f8] text-gray-800' // Normal AI response
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        
        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-[#f4f5f7] text-gray-500 p-4 rounded-lg text-sm animate-pulse border-l-4 border-gray-300 shadow-sm">
              🤖 Thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area (Floating style matching video) */}
   {/* Input Area: Spaced and Aesthetic Fix */}
<div className="absolute bottom-0 w-full p-6 bg-gradient-to-t from-white via-white/90 to-transparent">
  <div className="max-w-3xl mx-auto flex gap-4 items-center">
    <div className="relative flex-1">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        placeholder="Describe your interaction..."
        className="w-full p-4 px-6 pr-12 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 text-sm shadow-sm bg-white transition-all placeholder:text-gray-400"
        disabled={isLoading}
      />
    </div>
    
    <button
      onClick={handleSend}
      disabled={isLoading}
      className="bg-[#0070f3] hover:bg-blue-600 active:scale-95 text-white font-bold h-[52px] px-10 rounded-2xl flex items-center justify-center transition-all disabled:opacity-50 shadow-lg shadow-blue-200"
    >
      <span className="text-sm tracking-wide">Log</span>
    </button>
  </div>
</div>
    </div>
  );
};

export default ChatPanel;