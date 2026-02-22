import { useState } from 'react'
import Sidebar from './components/Sidebar/Sidebar';
import ChatArea from './components/Chat/ChatArea';
import InputArea from './components/Chat/InputArea';
import runGemini from './lib/gemini';
import './index.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const onSend = async (prompt) => {
    // Add user message
    setMessages(prev => [...prev, { role: 'user', text: prompt }]);
    setLoading(true);

    try {
      // Simulate API call
      const responseText = await runGemini(prompt);

      // Simulate streaming
      let currentText = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      const words = responseText.split(' ');

      for (let i = 0; i < words.length; i++) {
        currentText += (i === 0 ? '' : ' ') + words[i];

        // Update the last message
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'model', text: currentText };
          return newMessages;
        });

        // Random delay between words for realism
        await new Promise(resolve => setTimeout(resolve, Math.random() * 50 + 20));
      }

    } catch (error) {
      console.error("Error generating response:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <ChatArea messages={messages} />
        <InputArea onSend={onSend} />
      </main>
    </div>
  );
}

export default App

