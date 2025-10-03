import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import Contact from './Pages/Contact.jsx';
import Login from './Pages/Login.jsx';
import Packages from './components/Packages.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Cart from './components/Cart.jsx';
import { LanguageProvider } from './Context/LanguageContext.jsx';
import Language from './components/Language.jsx';
import { AuthProvider } from './Context/AuthContext.jsx';
import Layout from './components/Layout.jsx';

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
          <Router>
            <Layout>
              <Navbar />
              <Language />
               <div style={{ flex: 1, width: '100%', padding: '20px', maxWidth: '1500px', margin: '0 auto' }}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/packages" element={<Packages />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
                </div>
              <Footer />
            </Layout>
          </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;
