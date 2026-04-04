import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { resetPassword } = useAuth();
  const { addToast } = useToast();

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setMessage('');
      setLoading(true);
      await resetPassword(email);
      setMessage('Target acquired! Check your inbox for further instructions.');
      addToast('Password reset email sent!', 'success');
    } catch (error) {
      addToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page login-page">
      <div className="auth-card">
        <h2>Reset Password</h2>
        <p className="auth-subtitle">Lost your key? We'll forge a new one.</p>

        {message && <div style={{ background: 'rgba(76, 175, 80, 0.1)', color: '#4caf50', padding: '1rem', borderRadius: '10px', marginBottom: '1.5rem', fontSize: '0.9rem' }}>{message}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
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
          <button disabled={loading} type="submit" className="btn btn-primary btn-block">
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>

        <p className="auth-footer">
          Remembered it? <Link to="/login">Log In</Link>
        </p>
      </div>

      <style>{`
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
