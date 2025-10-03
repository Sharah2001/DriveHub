import React, { useState, useContext } from 'react';
import { LanguageContext } from '../Context/LanguageContext';

const LanguageDropdown = () => {
  const { language, changeLanguage } = useContext(LanguageContext);
  const [open, setOpen] = useState(false);

  const toggleDropdown = () => setOpen(!open);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'nl', label: 'Dutch' },
    { code: 'fr', label: 'French' },
  ];

  return (
    <div style={{ position: 'relative', display: 'inline-block', marginLeft: 'auto' }}>
      <button
        onClick={toggleDropdown}
        style={{
          padding: '8px 12px',
          fontSize: '18px',
          cursor: 'pointer',
          // border: '1px solid #333',
          // borderRadius: '10px',
          backgroundColor: 'white',
          color: '#232962ff'
        }}
      >
        ☰
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: '40px',
            left: 0,
            backgroundColor: '#fff',
            border: '1px solid #ccc',
            borderRadius: '5px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
            zIndex: 1000,
            width: '120px',
          }}
        >
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                changeLanguage(lang.code);
                setOpen(false);
              }}
              style={{
                width: '100%',
                padding: '10px',
                textAlign: 'left',
                backgroundColor: language === lang.code ? '#2a3381ff' : '#fff',
                color: language === lang.code ? '#fff' : '#000',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageDropdown;
