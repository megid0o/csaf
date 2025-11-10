import React from 'react';

const Message = ({ message }) => {
  const isOwn = message.sender === 'me'; // Здесь можно добавить логику определения отправителя

  return (
    <div className={`message ${isOwn ? 'own-message' : 'other-message'}`}>
      {message.imageUrl && (
        <div className="message-image">
          <img src={message.imageUrl} alt="Message" />
        </div>
      )}
      {message.text && <div className="message-text">{message.text}</div>}
      <div className="message-time">
        {message.timestamp?.toDate?.().toLocaleTimeString() || 'now'}
      </div>
    </div>
  );
};

export default Message;