const Logo = () => (
      <header style={{ padding: '60px 20px' }}>
        <img 
          src="/logo.png" 
          alt="Sendfr Logo" 
          style={{ maxWidth: '500px', marginBottom: '20px' }} 
        />
        <div style={{ 
          fontFamily: 'Montserrat, sans-serif', 
          fontSize: '28px', 
          fontWeight: '600', 
          color: '#4cc9f0', 
          textTransform: 'uppercase' 
        }}>
          See the cost, track the journey, Sendfr your way.
        </div>
      </header>
    );

    export default Logo;