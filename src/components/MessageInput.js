import React, { useState } from 'react';
import { Send, Camera } from 'lucide-react';
import { sendMessage } from '../firebase';
import CameraModal from './CameraModal';

const MessageInput = () => {
  const [text, setText] = useState('');
  const [showCamera, setShowCamera] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    await sendMessage({
      text: text.trim(),
      sender: 'me', // Здесь можно добавить систему пользователей
      type: 'text'
    });
    
    setText('');
  };

  const handleSendImage = async (imageUrl) => {
    await sendMessage({
      imageUrl,
      sender: 'me',
      type: 'image',
      text: '📷 Photo'
    });
  };

  return (
    <>
      <form className="message-input" onSubmit={handleSend}>
        <button
          type="button"
          className="camera-btn"
          onClick={() => setShowCamera(true)}
        >
          <Camera size={20} />
        </button>
        
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
        />
        
        <button type="submit" className="send-btn">
          <Send size={20} />
        </button>
      </form>

      {showCamera && (
        <CameraModal
          onClose={() => setShowCamera(false)}
          onSendImage={handleSendImage}
        />
      )}
    </>
  );
};

export default MessageInput;