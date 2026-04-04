import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup, loginWithGoogle } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      return addToast('Passwords do not match', 'error');
    }

    try {
      setLoading(true);
      await signup(email, password, name);
      addToast('Account created successfully!', 'success');
      navigate('/');
    } catch (error) {
      addToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    try {
      await loginWithGoogle();
      addToast('Logged in successfully!', 'success');
      navigate('/');
    } catch (error) {
      addToast(error.message, 'error');
    }
  }

  return (
    <div className="auth-page signup-page">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p className="auth-subtitle">Join the Ghorer Moshla family</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              required 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              required 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              required 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
            />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input 
              type="password" 
              required 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat your password"
            />
          </div>
          <button disabled={loading} type="submit" className="btn btn-primary btn-block">
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <button onClick={handleGoogleLogin} className="btn btn-outline btn-block btn-google">
          <img src="/google-icon.svg" alt="" /> Continue with Google
        </button>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </div>

      <style jsx>{`
        .auth-page {
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }
        .auth-card {
          background: var(--bg-elevated);
          border: 1px solid var(--card-border);
          padding: 2.5rem;
          border-radius: 20px;
          width: 100%;
          max-width: 450px;
          text-align: center;
          animation: fadeIn 0.5s ease;
        }
        h2 {
          font-family: var(--font-heading);
          font-size: 2rem;
          color: var(--gold);
          margin-bottom: 0.5rem;
        }
        .auth-subtitle {
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }
        .auth-form {
          text-align: left;
        }
        .form-group {
          margin-bottom: 1.25rem;
        }
        label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
        input {
          width: 100%;
          padding: 0.8rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--card-border);
          border-radius: 10px;
          color: var(--text-primary);
          font-family: var(--font-body);
          transition: all 0.3s ease;
        }
        input:focus {
          outline: none;
          border-color: var(--gold);
          background: rgba(255, 255, 255, 0.08);
        }
        .btn-block {
          width: 100%;
          justify-content: center;
          margin-top: 1rem;
        }
        .auth-divider {
          position: relative;
          text-align: center;
          margin: 1.5rem 0;
        }
        .auth-divider::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
          background: var(--card-border);
        }
        .auth-divider span {
          position: relative;
          background: var(--bg-elevated);
          padding: 0 1rem;
          color: var(--text-muted);
          font-size: 0.8rem;
          font-weight: 600;
        }
        .btn-google {
          gap: 0.75rem;
        }
        .btn-google img {
          width: 20px;
          height: 20px;
        }
        .auth-footer {
          margin-top: 2rem;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }
        .auth-footer a {
          color: var(--gold);
          font-weight: 600;
          text-decoration: none;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
