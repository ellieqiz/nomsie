import {createRoot} from 'react-dom/client';
import {Analytics} from '@vercel/analytics/react';
import {LanguageProvider} from './i18n/LanguageContext';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <LanguageProvider>
    <App />
    <Analytics />
  </LanguageProvider>
);
