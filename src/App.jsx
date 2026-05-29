import Logo from './components/Logo';

function App() {
  return (
    <main>
      <Logo />
      
      {/* Main Content */}
      <div className="content" style={{ padding: '50px 20px', maxWidth: '800px', margin: 'auto' }}>
        <h2>Your On-Demand Shipping Solution</h2>
        <p>Sendfr makes shipping documents and small items easier than ever. Get transparent pricing, real-time GPS tracking, and reliable delivery right at your fingertips.</p>
        
        {/* Features Row */}
        <div className="features" style={{ display: 'flex', justifyContent: 'space-around', marginTop: '40px' }}>
          <div className="feature-item" style={{ flex: 1, padding: '10px' }}>
            <h3>Transparent Pricing</h3>
            <p>Know exactly what you'll pay before you send.</p>
          </div>
          <div className="feature-item" style={{ flex: 1, padding: '10px' }}>
            <h3>Real-Time Tracking</h3>
            <p>Follow your item's journey on a live map.</p>
          </div>
          <div className="feature-item" style={{ flex: 1, padding: '10px' }}>
            <h3>Fast Delivery</h3>
            <p>Get your items where they need to be, quickly.</p>
          </div>
        </div>
      </div>

      {/* Download Section */}
      <div className="download-section" style={{ marginTop: '50px', padding: '40px', backgroundColor: '#1a1a1a' }}>
        <h2>Coming Soon to Your App Store</h2>
        <p>We're putting the finishing touches on the Sendfr app. Check back soon to download.</p>
      </div>
    </main>
  );
}

export default App;