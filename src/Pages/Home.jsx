import React, { useContext } from 'react';
import { LanguageContext } from '../Context/LanguageContext';
import Layout from '../components/Layout';

function Home() {
  const context = useContext(LanguageContext);
  
  
  if (!context) {
    throw new Error('Home must be used within a LanguageProvider');
  }
  
  const { t } = context;

  const homeStyle = {
    padding: "20px",
    textAlign: "center",
  };

  return (
    <Layout>
    <div style={homeStyle}>
      <h1 style={{ color: "#003366", marginBottom:"20px" }}>{t('welcome_message')}</h1>
      <p style={{ color:"#003366", fontSize:"18px"}}>{t('tagline')}</p>
    </div>
    </Layout>
  );
}

export default Home;