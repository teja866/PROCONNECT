import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [error, setError] = useState('');
  const [showSplash, setShowSplash] = useState(true);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!selectedRole) {
      setError('Please select your role');
      return;
    }

    const result = login(email, password, selectedRole);
    
    if (result.success) {
      // Navigate based on role
      switch (result.user.role) {
        case 'admin':
          navigate('/admin/dashboard');
          break;
        case 'professional':
          navigate('/professional/dashboard');
          break;
        case 'user':
          navigate('/user/dashboard');
          break;
        case 'support':
          navigate('/support/dashboard');
          break;
        default:
          navigate('/');
      }
    } else {
      setError(result.error);
    }
  };

  const fillCredentials = (role, emailAddr) => {
    setSelectedRole(role);
    setEmail(emailAddr);
    setPassword('password123');
  };

  return (
    <>
      {showSplash && (
        <div className="splash-screen">
          <div className="splash-content">
            <div className="logo-circle">
              <div className="logo-letter">P</div>
            </div>
            <h1 className="splash-title">ProConnect</h1>
            <p className="splash-subtitle">Connect with the Right Professional</p>
          </div>
        </div>
      )}
      
      <div className={`login-container ${showSplash ? 'hidden' : ''}`}>
        <div className="login-box">
        <div className="login-header">
          <h1>ProConnect</h1>
          <p>Connect with the Right Professional</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="role">Select Your Role</label>
            <select
              id="role"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              required
              className="role-select"
            >
              <option value="">-- Choose Role --</option>
              <option value="admin">Admin</option>
              <option value="professional">Professional</option>
              <option value="user">User</option>
              <option value="support">Customer Support</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          
          <button type="submit" className="login-button">
            Sign In
          </button>
        </form>
          
        <div className="demo-credentials">
          <h4>Demo Credentials (Click to auto-fill)</h4>
          <div className="credentials-list">
            <div className="credential-item" onClick={() => fillCredentials('admin', 'admin@platform.com')}>
              <strong>Admin:</strong> admin@platform.com | password123
            </div>
            <div className="credential-item" onClick={() => fillCredentials('professional', 'pro@platform.com')}>
              <strong>Professional:</strong> pro@platform.com | password123
            </div>
            <div className="credential-item" onClick={() => fillCredentials('user', 'user@platform.com')}>
              <strong>User:</strong> user@platform.com | password123
            </div>
            <div className="credential-item" onClick={() => fillCredentials('support', 'support@platform.com')}>
              <strong>Support:</strong> support@platform.com | password123
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default Login;
