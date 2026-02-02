import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import App from './App.tsx';
import { AntdConfigProvider, NotificationProvider, ThemeProvider } from './core';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <AntdConfigProvider>
        <NotificationProvider>
          <App />
        </NotificationProvider>
      </AntdConfigProvider>
    </ThemeProvider>
  </StrictMode>,
);
