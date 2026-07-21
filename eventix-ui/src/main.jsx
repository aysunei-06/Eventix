import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// CSS fayllarını bura əlavə edin:
import './reset.css'; // Əgər sıfırlamanı reset.css-ə yazmısınızsa
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);