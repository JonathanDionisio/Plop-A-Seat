// Entry point: loads the styles and puts <App /> on the page.
import { createRoot } from 'react-dom/client';
import '@plop-ui/fonts/fonts.css';
import '@plop-ui/react/styles.css';
import './styles/base.css';
import './styles/cabin.css';
import './styles/passengers.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
