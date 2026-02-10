import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './CSS/global.css';
import './CSS/pageinicio.css';
import './CSS/header.css';
import './CSS/pagesobre.css';
import './CSS/pageprodutos.css';
import './CSS/cardproduto.css';
import './CSS/pagecontato.css';
import './CSS/pagerodapefooter.css';
import './CSS/carrossel.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
