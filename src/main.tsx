import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import AnimatedGrid from './components/AnimatedGrid.tsx'
import './index.css'

// Render Projects Slider
const projectsRoot = document.getElementById('projects-root');
if (projectsRoot) {
  ReactDOM.createRoot(projectsRoot).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}

// Render Animated Grid in Values section
const valuesGridRoot = document.querySelector('.values-grid-bg');
if (valuesGridRoot) {
  ReactDOM.createRoot(valuesGridRoot).render(
    <React.StrictMode>
      <AnimatedGrid />
    </React.StrictMode>,
  )
}

// Render Animated Grid in Contact section
const contactGridRoot = document.querySelector('.contact-right');
if (contactGridRoot) {
  // We want to replace the image but keep the chrome logo
  // So we prepend the grid
  const gridContainer = document.createElement('div');
  gridContainer.className = 'absolute inset-0 z-0';
  contactGridRoot.prepend(gridContainer);
  
  ReactDOM.createRoot(gridContainer).render(
    <React.StrictMode>
      <AnimatedGrid />
    </React.StrictMode>,
  )
}
