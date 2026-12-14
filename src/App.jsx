import Hero from './components/Hero';
import Services from './components/Services';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import Loader from './components/Loader';
import { ThemeProvider } from './context/ThemeContext';
import { useState, useEffect } from 'react';

const App = () => {

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-red-500 dark:text-yellow-500 transition-colors duration-500">
        {isLoading && <Loader  isLoading={isLoading} />}
        {!isLoading && (
          <>
            <Navigation />
            <Hero />
            <Services />
            <Contact />
          </>
        )}

      </div>
    </ThemeProvider>
  );
};

export default App;
