import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ThreatsSection from './components/ThreatsSection.jsx';
import PasswordLab from './components/PasswordLab.jsx';
import TipsSection from './components/TipsSection.jsx';
import ChecklistSection from './components/ChecklistSection.jsx';
import QuizSection from './components/QuizSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import './styles.css';

const THEME_KEY = 'cybersafe-theme';

const getInitialTheme = () => {
  const storedTheme = localStorage.getItem(THEME_KEY);

  if (storedTheme) {
    return storedTheme === 'dark';
  }

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
};

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(getInitialTheme);

  useEffect(() => {
    const theme = isDarkMode ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [isDarkMode]);

  return (
    <div className="app-shell">
      <Header isDarkMode={isDarkMode} onToggleTheme={() => setIsDarkMode((current) => !current)} />
      <main>
        <Hero />
        <ThreatsSection />
        <PasswordLab />
        <TipsSection />
        <ChecklistSection />
        <QuizSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
