import React, { useState, useEffect } from 'react';
import { db, subscribeToMessages } from './firebase';
import Chat from './components/Chat';
import './styles/App.css';

function App() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Подписываемся на обновления сообщений
    const unsubscribe = subscribeToMessages((newMessages) => {
      setMessages(newMessages);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="app">
      <Chat messages={messages} />
    </div>
  );
}

export default App;