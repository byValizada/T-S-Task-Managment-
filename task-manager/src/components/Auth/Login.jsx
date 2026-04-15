import { useState } from 'react';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Login və parol daxil edin');
      return;
    }
    onLogin(username, password);
  };

  return (
    <div className="login-container">
      <h2>Sistemə Daxil Ol</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Login:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Login daxil edin"
          />
        </div>
        <div>
          <label>Parol:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Parol daxil edin"
          />
        </div>
        {error && <p className="error">{error}</p>}
        <button type="submit">Daxil ol</button>
      </form>
    </div>
  );
};

export default Login;