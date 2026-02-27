import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.tsx'
import { store } from './store'

console.log('Iniciando aplicação React...');

try {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    console.error('Elemento root não encontrado!');
  } else {
    console.log('Elemento root encontrado, renderizando...');
    createRoot(rootElement).render(
      <StrictMode>
        <Provider store={store}>
          <App />
        </Provider>
      </StrictMode>,
    )
    console.log('Renderização iniciada.');
  }
} catch (error) {
  console.error('Erro fatal na inicialização:', error);
}
