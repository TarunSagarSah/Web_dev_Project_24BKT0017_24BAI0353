import { useState } from 'react';

function Login({ students, onLogin, onAdmin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const matched = students.find(s => s.name.toLowerCase() === password.toLowerCase());

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <h2 style={{ marginBottom: '6px' }}>Student Portal</h2>
      <p style={{ color: '#555', marginBottom: '20px', fontSize: '0.9rem' }}>Login to your account</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '280px', background: 'white', padding: '24px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <div>
          <label style={{ fontSize: '0.85rem', display: 'block', marginBottom: '4px' }}>Username</label>
          <input
            placeholder="Enter username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{ width: '100%', padding: '8px', fontSize: '0.9rem', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>
        <div>
          <label style={{ fontSize: '0.85rem', display: 'block', marginBottom: '4px' }}>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ width: '100%', padding: '8px', fontSize: '0.9rem', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>
        <button
          onClick={matched ? () => onLogin(matched) : () => {}}
          style={{
            padding: '10px', fontSize: '0.95rem',
            background: '#243b55', color: 'white',
            border: 'none', borderRadius: '4px',
            cursor: matched ? 'pointer' : 'default',
            marginTop: '4px',
          }}
        >
          Login
        </button>

        {password.length > 0 && !matched && (
          <p style={{ color: 'red', fontSize: '0.8rem', textAlign: 'center' }}>Invalid credentials</p>
        )}
      </div>
      <button
        onClick={onAdmin}
        style={{
          position: 'fixed', bottom: '20px', right: '20px',
          padding: '6px 12px', fontSize: '0.75rem',
          background: '#eee', border: '1px solid #bbb',
          borderRadius: '4px', cursor: 'pointer', color: '#333',
        }}
      >
        Admin ⚙
      </button>
    </div>
  );
}

export default Login;
