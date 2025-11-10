import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp, onSnapshot, query, orderBy } from 'firebase/firestore';

// ⚠️ ЗАМЕНИТЕ ЭТОТ КОНФИГ НА ВАШ С FIREBASE CONSOLE
const firebaseConfig = {
  apiKey: "your-api-key-here",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Функция для отправки сообщения
export const sendMessage = async (messageData) => {
  try {
    await addDoc(collection(db, 'messages'), {
      ...messageData,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.error('Error sending message:', error);
  }
};

// Функция для подписки на сообщения
export const subscribeToMessages = (callback) => {
  const q = query(collection(db, 'messages'), orderBy('timestamp'));
  
  return onSnapshot(q, (snapshot) => {
    const messages = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(messages);
  });
};