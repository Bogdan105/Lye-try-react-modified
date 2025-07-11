import { createRoot } from 'react-dom/client';
import App from './app.jsx'; // Импортируем новый компонент

const root = createRoot(document.getElementById('root'));
root.render(<App />);