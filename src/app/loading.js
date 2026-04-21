import { HashLoader } from 'react-spinners';

export default function Loading() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff',
        fontFamily: 'sans-serif',
      }}
    >
      <HashLoader size={60} />

      <p style={{ marginTop: '20px', fontSize: '1.2rem', fontWeight: 'bold' }}>
        Loading dashboard...
      </p>
    </div>
  );
}
