import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import {legacyDestination} from './seo.js';
import './styles.css';
const legacy=legacyDestination(location);if(legacy)history.replaceState(null,'',legacy);
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);