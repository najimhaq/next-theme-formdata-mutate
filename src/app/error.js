'use client';

export default function Error({ error }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          backgroundColor: '#fff',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
          textAlign: 'center',
          maxWidth: '400px',
        }}
      >
        <h2 style={{ color: '#e63946', marginBottom: '15px' }}>
          ⚠️ Something went wrong
        </h2>
        <p style={{ color: '#333', fontSize: '1rem' }}>{error.message}</p>
        <button
          onClick={() => window.location.reload()}
          style={{
            marginTop: '20px',
            padding: '10px 20px',
            backgroundColor: '#e63946',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Reload Page
        </button>
      </div>
    </div>
  );
}
