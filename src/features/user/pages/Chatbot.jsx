
import React, { useState, useRef, useEffect } from 'react';
import { chatbot } from '../homeService/homeService';
import { RiGeminiFill } from 'react-icons/ri';
import { FiSend, FiUser, FiMessageSquare } from 'react-icons/fi';
import MarkdownRenderer from '../component/MarkdownRenderer';

function Chatbot() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function chat() {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();

    setMessages(prev => [
      ...prev,
      { role: 'user', content: userMessage }
    ]);

    setInput('');
    setLoading(true);

    try {
      const response = await chatbot(userMessage);

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: response.response.content
        }
      ]);

    } catch (error) {
      console.log('Error:', error);

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'Something went wrong. Please try again.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-white flex flex-col">

      {/* Header */}
      <header className="h-16 border-b border-gray-800 flex items-center px-5 md:px-10 gap-3">
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl">
          <RiGeminiFill className="text-2xl text-white" />
        </div>

        <div>
          <h1 className="font-semibold text-lg">AI Assistant</h1>
          <p className="text-xs text-gray-400">Powered by Gemini</p>
        </div>

        <div className="ml-auto flex items-center gap-2 text-sm text-green-400">
          <span className="w-2 h-2 rounded-full bg-green-400"></span>
          Online
        </div>
      </header>

      {/* Chat Messages */}
      <main className="flex-1 overflow-y-auto px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-6">

          {messages.length === 0 && (
            <div className="min-h-[60vh] flex flex-col justify-center items-center text-center">

              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-5 rounded-2xl mb-5 shadow-lg shadow-purple-500/20">
                <RiGeminiFill className="text-5xl" />
              </div>

              <h2 className="text-3xl font-bold mb-3">
                How can I help you?
              </h2>

              <p className="text-gray-400 max-w-md">
                Ask me anything. I can help you with coding,
                learning, debugging, and much more.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 w-full max-w-lg">
                {[
                  'Explain Node.js',
                  'Create a React project',
                  'How does async/await work?',
                  'Help me debug my code'
                ].map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setInput(item)}
                    className="border border-gray-800 bg-gray-900/60 hover:bg-gray-800 p-4 rounded-xl text-sm text-left transition"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex gap-3 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'assistant' && (
                <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <RiGeminiFill className="text-xl" />
                </div>
              )}

              <div
                className={`max-w-[85%] md:max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-7 whitespace-pre-wrap break-words ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-sm'
                    : 'bg-[#1b1b24] text-gray-200 rounded-bl-sm border border-gray-800'
                }`}
              >
                <MarkdownRenderer content={msg.content}/>
               
              </div>

              {msg.role === 'user' && (
                <div className="w-9 h-9 shrink-0 rounded-full bg-gray-700 flex items-center justify-center">
                  <FiUser className="text-lg" />
                </div>
              )}
            </div>
          ))}

          {/* Loading */}
          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center">
                <RiGeminiFill className="text-xl" />
              </div>

              <div className="bg-[#1b1b24] border border-gray-800 px-5 py-4 rounded-2xl flex gap-1.5">
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:150ms]"></span>
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:300ms]"></span>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </main>

      {/* Input Area */}
      <footer className="sticky bottom-0 bg-[#0b0b0f] border-t border-gray-800 px-4 py-5">
        <div className="max-w-3xl mx-auto">

          <div className="flex items-center gap-3 bg-[#1b1b24] border border-gray-700 focus-within:border-purple-500 rounded-2xl px-4 py-2 transition">

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') chat();
              }}
              placeholder="Ask anything..."
              className="flex-1 bg-transparent outline-none text-white placeholder-gray-500 py-3 text-sm min-w-0"
            />

            <button
              onClick={chat}
              disabled={!input.trim() || loading}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed p-3 rounded-xl transition"
            >
              <FiSend className="text-lg" />
            </button>

          </div>

          <p className="text-center text-xs text-gray-600 mt-3">
            AI can make mistakes. Verify important information.
          </p>

        </div>
      </footer>

    </div>
  );
}

export default Chatbot;
