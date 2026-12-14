import { useEffect, useState } from 'react';

const sections = ['home', 'services', 'contact'];

const Navigation = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-40% 0px -40% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigation = (section) => {
    document.getElementById(section)?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed top-1/2 -translate-y-1/2 right-12 z-50 hidden md:flex h-75 w-px flex-col justify-between items-center bg-red-500 dark:bg-yellow-500 transition-colors duration-500">
      {sections.map((section) => (
        <button
          key={section}
          onClick={() => handleNavigation(section)}
          aria-label={`Navigate to ${section}`}
          className={`w-5 aspect-square border border-red-500 dark:border-yellow-500 rounded-full bg-gray-300 transition-colors duration-500 ${activeSection === section ? 'bg-red-500 dark:bg-yellow-500' : ''}`}
        />
      ))}
    </div>
  );
};

export default Navigation;
