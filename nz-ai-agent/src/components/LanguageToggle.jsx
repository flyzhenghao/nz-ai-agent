import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const LanguageToggle = () => {
    const { language, setLanguage } = useLanguage();

    return (
        <button
            onClick={() => setLanguage(language === 'en' ? 'cn' : 'en')}
            className="btn btn-ghost"
            style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                fontSize: '0.9rem',
                zIndex: 100
            }}
        >
            {language === 'en' ? '🇨🇳 中文' : '🇳🇿 English'}
        </button>
    );
};

export default LanguageToggle;
