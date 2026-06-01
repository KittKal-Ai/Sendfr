import { useEffect } from 'react';
import './App.css'; 
import { Analytics } from '@vercel/analytics/react';
import ReactGA from 'react-ga4';


ReactGA.initialize("G-9JTBBGCNNM");

function App() {

  // 4. pageview when the app loads
  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: window.location.pathname });
  }, []);


  return (
    <main>
      
      {/* 1. THE NEW RESPONSIVE HERO LOGO */}
      <div className="hero">
        <img src="/logo.png" alt="Sendfr Logo" />
      </div>
      
      {/* 2. MAIN CONTENT */}
      <div className="content" style={{ padding: '20px', maxWidth: '800px', margin: 'auto', textAlign: 'center' }}>
        <h2>Your On-Demand Shipping Solution</h2>
        <p>Sendfr makes shipping documents and small items easier than ever. Get transparent pricing, real-time GPS tracking, and reliable delivery right at your fingertips.</p>
        
        {/* Features Row (Updated with flexWrap so it doesn't break on phones) */}
        <div className="features" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-around', marginTop: '40px', gap: '20px' }}>
          
          <div className="feature-item" style={{ flex: '1 1 250px', padding: '10px' }}>
            <h3>Transparent Pricing</h3>
            <p>Know exactly what you'll pay before you send.</p>
          </div>
          
          <div className="feature-item" style={{ flex: '1 1 250px', padding: '10px' }}>
            <h3>Real-Time Tracking</h3>
            <p>Follow your item's journey on a live map.</p>
          </div>
          
          <div className="feature-item" style={{ flex: '1 1 250px', padding: '10px' }}>
            <h3>Fast Delivery</h3>
            <p>Get your items where they need to be, quickly.</p>
          </div>

        </div>
      </div>

      {/* 3. DOWNLOAD SECTION */}
      <div className="download-section" style={{ marginTop: '50px', padding: '40px', backgroundColor: '#1a1a1a', color: 'white', textAlign: 'center' }}>
        <h2>Coming Soon to Your App Store</h2>
        <p>We're putting the finishing touches on the Sendfr app. Check back soon to download.</p>
      </div>

      {/* 4. VERCEL ANALYTICS COMPONENT */}
      <Analytics />

    </main>
  );
}

export default App;