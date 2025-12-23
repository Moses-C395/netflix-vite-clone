export default function Banner() {
    return (
      <div
        style={{
          height: '300px',
          backgroundColor: '#222',
          color: 'white',
          padding: '60px 40px',
        }}
      >
        <h1 style={{ fontSize: '40px' }}>Featured Movie</h1>
        <p style={{ maxWidth: '500px' }}>
          This is where the featured movie description will go.
        </p>
  
        <div style={{ marginTop: '20px' }}>
          <button style={buttonStyle}>Play</button>
          <button style={buttonStyle}>More Info</button>
        </div>
      </div>
    )
  }
  
  const buttonStyle = {
    marginRight: '10px',
    padding: '10px 20px',
    border: 'none',
    cursor: 'pointer',
  }
  