import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import { KeyRound, User } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // If already logged in, redirect straight to dashboard
    const adminInfo = localStorage.getItem('adminInfo');
    if (adminInfo) {
      navigate('/admin/dashboard');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { data } = await adminAPI.login({ username, password });
      localStorage.setItem('adminInfo', JSON.stringify(data));
      navigate('/admin/dashboard');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-100 px-4 py-12">
      <div className="max-w-md w-full">
        {loading && <Loader size="medium" />}
        
        <Card className="p-8 bg-white border border-stone-200">
          <div className="text-center mb-8">
            <span className="text-4xl">🪔</span>
            <h1 className="font-serif font-bold text-2xl text-stone-850 mt-3 leading-none">
              श्री राधा कृष्ण मंदिर
            </h1>
            <p className="text-[10px] text-saffron font-bold uppercase tracking-widest mt-1.5 font-sans">
              Admin Portal Login
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border-l-4 border-crimson text-red-700 text-xs font-semibold rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Username"
              id="username"
              placeholder="Enter admin username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <Input
              label="Password"
              id="password"
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button type="submit" variant="primary" className="mt-4 font-bold py-3 text-sm flex items-center justify-center gap-2">
              <KeyRound size={16} />
              <span>Log In</span>
            </Button>
          </form>

          <div className="text-center mt-6">
            <button
              onClick={() => navigate('/')}
              className="text-stone-400 hover:text-stone-600 text-xs border-none bg-transparent cursor-pointer font-semibold underline"
            >
              ← Back to Public Website
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;
