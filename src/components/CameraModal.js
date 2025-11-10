import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { X, Camera, RotateCcw, Check } from 'lucide-react';

const CameraModal = ({ onClose, onSendImage }) => {
  const webcamRef = useRef(null);
  const [capturedImage, setCapturedImage] = useState(null);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    setCapturedImage(imageSrc);
  }, [webcamRef]);

  const retake = () => {
    setCapturedImage(null);
  };

  const uploadToCloudinary = async (imageData) => {
    // ⚠️ ЗАМЕНИТЕ НА ВАШ CLOUD NAME И UPLOAD PRESET
    const cloudName = 'your-cloud-name';
    const uploadPreset = 'messenger_uploads';

    try {
      const formData = new FormData();
      
      // Конвертируем base64 в файл
      const response = await fetch(imageData);
      const blob = await response.blob();
      const file = new File([blob], 'photo.jpg', { type: 'image/jpeg' });
      
      formData.append('file', file);
      formData.append('upload_preset', uploadPreset);

      const cloudinaryResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await cloudinaryResponse.json();
      return data.secure_url;
    } catch (error) {
      console.error('Upload error:', error);
      throw error;
    }
  };

  const sendImage = async () => {
    try {
      const imageUrl = await uploadToCloudinary(capturedImage);
      onSendImage(imageUrl);
      onClose();
    } catch (error) {
      alert('Error uploading image. Please try again.');
    }
  };

  return (
    <div className="camera-modal">
      <div className="camera-header">
        <button onClick={onClose} className="close-btn">
          <X size={24} />
        </button>
        <h3>Take Photo</h3>
      </div>

      <div className="camera-preview">
        {!capturedImage ? (
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            className="webcam"
          />
        ) : (
          <img src={capturedImage} alt="Captured" className="captured-img" />
        )}
      </div>

      <div className="camera-controls">
        {!capturedImage ? (
          <button onClick={capture} className="capture-btn">
            <Camera size={24} />
          </button>
        ) : (
          <div className="review-controls">
            <button onClick={retake} className="control-btn">
              <RotateCcw size={20} />
              Retake
            </button>
            <button onClick={sendImage} className="control-btn primary">
              <Check size={20} />
              Send
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CameraModal;