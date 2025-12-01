import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { FcGoogle } from 'react-icons/fc';
import { FaApple } from 'react-icons/fa';

const UserAuth = ({ onLogin }) => {
    const { t } = useLanguage();
    const [isLogin, setIsLogin] = useState(true);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        phone: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const users = JSON.parse(localStorage.getItem('clientUsers') || '[]');

        if (isLogin) {
            // Login Logic
            const user = users.find(u => u.email === formData.email && u.password === formData.password);
            if (user) {
                onLogin(user, rememberMe);
            } else {
                setError('Invalid email or password');
            }
        } else {
            // Register Logic
            if (users.find(u => u.email === formData.email)) {
                setError('Email already registered');
                return;
            }

            const newUser = {
                id: Date.now(),
                ...formData,
                role: 'client'
            };

            const updatedUsers = [...users, newUser];
            localStorage.setItem('clientUsers', JSON.stringify(updatedUsers));
            onLogin(newUser, rememberMe);
        }
    };

    const handleSSO = (provider) => {
        // Mock SSO Login
        const mockUser = {
            id: Date.now(),
            name: `${provider} User`,
            email: `user@${provider.toLowerCase()}.com`,
            role: 'client',
            provider: provider
        };
        onLogin(mockUser, rememberMe);
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)'
        }}>
            <div className="glass-panel animate-fade-in" style={{
                padding: '3rem',
                borderRadius: '1.5rem',
                width: '100%',
                maxWidth: '450px',
                background: 'rgba(255, 255, 255, 0.9)'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-secondary)', marginBottom: '0.5rem' }}>
                        {isLogin ? 'Welcome Back' : 'Create Account'}
                    </h2>
                    <p style={{ color: 'var(--text-muted)' }}>
                        {isLogin ? 'Sign in to continue your property journey' : 'Join us to find your dream home'}
                    </p>
                </div>

                {error && (
                    <div style={{
                        background: '#fee2e2',
                        color: '#991b1b',
                        padding: '0.75rem',
                        borderRadius: '0.5rem',
                        marginBottom: '1.5rem',
                        textAlign: 'center',
                        fontSize: '0.875rem'
                    }}>
                        {error}
                    </div>
                )}

                {/* SSO Buttons */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                    <button
                        onClick={() => handleSSO('Google')}
                        className="btn"
                        style={{
                            background: 'white',
                            border: '1px solid #e2e8f0',
                            color: '#1e293b',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem',
                            padding: '0.75rem'
                        }}
                    >
                        <FcGoogle size={20} />
                        Continue with Google
                    </button>
                    <button
                        onClick={() => handleSSO('Apple')}
                        className="btn"
                        style={{
                            background: 'black',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem',
                            padding: '0.75rem'
                        }}
                    >
                        <FaApple size={20} />
                        Continue with Apple
                    </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }}></div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Or continue with email</span>
                    <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }}></div>
                </div>

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Full Name</label>
                                <input
                                    type="text"
                                    required
                                    className="input"
                                    style={{ width: '100%' }}
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Phone Number <span style={{ color: 'var(--text-muted)', fontWeight: 'normal' }}>(Optional)</span></label>
                                <input
                                    type="tel"
                                    className="input"
                                    style={{ width: '100%' }}
                                    value={formData.phone}
                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </>
                    )}

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email Address</label>
                        <input
                            type="email"
                            required
                            className="input"
                            style={{ width: '100%' }}
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Password</label>
                        <input
                            type="password"
                            required
                            className="input"
                            style={{ width: '100%' }}
                            value={formData.password}
                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center' }}>
                        <input
                            type="checkbox"
                            id="rememberMe"
                            checked={rememberMe}
                            onChange={e => setRememberMe(e.target.checked)}
                            style={{ marginRight: '0.5rem' }}
                        />
                        <label htmlFor="rememberMe" style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Remember me</label>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.125rem' }}>
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                    <button
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError('');
                        }}
                        style={{ background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontWeight: '600' }}
                    >
                        {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UserAuth;
