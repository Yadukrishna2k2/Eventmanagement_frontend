import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';

function LoginPage() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [errors, setErrors] = useState({});
    const [submissionStatus, setSubmissionStatus] = useState({ status: 'idle', message: '' });
    const [showPassword, setShowPassword] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is not valid';
        }
        if (!formData.password.trim()) {
            newErrors.password = 'Password is required';
        }
        return newErrors;
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const newErrors = validateForm();

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setSubmissionStatus({ status: 'loading', message: '' });
        console.log('Logging in with:', formData);

        setTimeout(() => {
            setSubmissionStatus({ status: 'success', message: 'You have been successfully logged in!' });
            setErrors({});
        }, 2000);
    };

    const handleBackClick = () => {
        window.location.href = '/';
    };

    const styles = {
        container: {
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            fontFamily: "'Inter', sans-serif",
            position: 'relative',
        },
        backButton: {
            position: 'fixed',
            top: '20px',
            left: '20px',
            zIndex: 1000,
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        },
        wrapper: {
            width: '100%',
            maxWidth: '440px',
        },
        card: {
            backgroundColor: 'white',
            borderRadius: '24px',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
            overflow: 'hidden',
        },
        header: {
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '48px 32px',
            textAlign: 'center',
        },
        iconWrapper: {
            width: '80px',
            height: '80px',
            backgroundColor: 'white',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
        },
        title: {
            fontSize: '32px',
            fontWeight: '800',
            color: 'white',
            marginBottom: '8px',
        },
        subtitle: {
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: '14px',
        },
        formSection: {
            padding: '40px 32px',
        },
        alert: {
            padding: '16px',
            borderRadius: '12px',
            marginBottom: '24px',
            fontSize: '14px',
            fontWeight: '500',
        },
        alertSuccess: {
            backgroundColor: '#f0fdf4',
            border: '1px solid #bbf7d0',
            color: '#166534',
        },
        alertError: {
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#991b1b',
        },
        fieldGroup: {
            marginBottom: '24px',
        },
        label: {
            display: 'block',
            fontSize: '14px',
            fontWeight: '600',
            color: '#374151',
            marginBottom: '8px',
        },
        inputWrapper: {
            position: 'relative',
        },
        iconLeft: {
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
        },
        input: {
            width: '100%',
            padding: '12px 16px 12px 48px',
            fontSize: '14px',
            border: '2px solid #e5e7eb',
            borderRadius: '12px',
            outline: 'none',
            transition: 'all 0.3s',
        },
        inputError: {
            borderColor: '#ef4444',
        },
        inputFocus: {
            borderColor: '#667eea',
        },
        passwordInput: {
            paddingRight: '48px',
        },
        eyeButton: {
            position: 'absolute',
            right: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
        },
        errorText: {
            marginTop: '8px',
            fontSize: '12px',
            color: '#ef4444',
        },
        forgotPassword: {
            display: 'flex',
            justifyContent: 'flex-end',
            marginBottom: '24px',
        },
        forgotLink: {
            fontSize: '14px',
            fontWeight: '600',
            color: '#667eea',
            textDecoration: 'none',
            transition: 'color 0.3s',
        },
        submitButton: {
            width: '100%',
            padding: '14px',
            fontSize: '16px',
            fontWeight: '600',
            color: 'white',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.3s',
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
        },
        submitButtonDisabled: {
            opacity: '0.5',
            cursor: 'not-allowed',
        },
        spinner: {
            width: '20px',
            height: '20px',
            border: '2px solid white',
            borderTop: '2px solid transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto',
        },
        signupSection: {
            marginTop: '32px',
            textAlign: 'center',
        },
        signupText: {
            color: '#6b7280',
            fontSize: '14px',
        },
        signupLink: {
            fontWeight: '600',
            color: '#667eea',
            textDecoration: 'none',
            transition: 'color 0.3s',
        },
        footer: {
            textAlign: 'center',
            color: 'white',
            fontSize: '14px',
            marginTop: '32px',
            opacity: '0.9',
        },
    };

    return (
        <div style={styles.container}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
                
                * {
                    box-sizing: border-box;
                    margin: 0;
                    padding: 0;
                }

                @keyframes spin {
                    to { transform: rotate(360deg); }
                }

                .input-field:focus {
                    border-color: #667eea !important;
                }

                .submit-btn:hover:not(:disabled) {
                    transform: scale(1.02);
                    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.5);
                }

                .forgot-link:hover {
                    color: #764ba2;
                }

                .signup-link:hover {
                    color: #764ba2;
                }

                .eye-btn:hover svg {
                    color: #374151;
                }

                .back-btn:hover {
                    backgroundColor: rgba(255, 255, 255, 0.3);
                    transform: scale(1.05);
                    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
                }
            `}</style>

            {/* Back Button */}
            <button
                onClick={handleBackClick}
                className="back-btn"
                style={styles.backButton}
                aria-label="Back to home"
            >
                <ArrowLeft size={24} color="white" />
            </button>

            <div style={styles.wrapper}>
                <div style={styles.card}>
                    {/* Header */}
                    <div style={styles.header}>
                        <div style={styles.iconWrapper}>
                            <Lock size={40} color="#667eea" />
                        </div>
                        <h1 style={styles.title}>Welcome Back!</h1>
                        <p style={styles.subtitle}>Sign in to continue to your dashboard</p>
                    </div>

                    {/* Form */}
                    <div style={styles.formSection}>
                        {submissionStatus.status === 'success' && (
                            <div style={{ ...styles.alert, ...styles.alertSuccess }}>
                                {submissionStatus.message}
                            </div>
                        )}
                        {submissionStatus.status === 'error' && (
                            <div style={{ ...styles.alert, ...styles.alertError }}>
                                {submissionStatus.message}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            {/* Email Field */}
                            <div style={styles.fieldGroup}>
                                <label htmlFor="email" style={styles.label}>
                                    Email Address
                                </label>
                                <div style={styles.inputWrapper}>
                                    <div style={styles.iconLeft}>
                                        <Mail size={20} color="#9ca3af" />
                                    </div>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="input-field"
                                        style={{
                                            ...styles.input,
                                            ...(errors.email ? styles.inputError : {}),
                                        }}
                                        placeholder="Enter your email"
                                    />
                                </div>
                                {errors.email && (
                                    <p style={styles.errorText}>{errors.email}</p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div style={styles.fieldGroup}>
                                <label htmlFor="password" style={styles.label}>
                                    Password
                                </label>
                                <div style={styles.inputWrapper}>
                                    <div style={styles.iconLeft}>
                                        <Lock size={20} color="#9ca3af" />
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        className="input-field"
                                        style={{
                                            ...styles.input,
                                            ...styles.passwordInput,
                                            ...(errors.password ? styles.inputError : {}),
                                        }}
                                        placeholder="Enter your password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="eye-btn"
                                        style={styles.eyeButton}
                                    >
                                        {showPassword ? (
                                            <EyeOff size={20} color="#9ca3af" />
                                        ) : (
                                            <Eye size={20} color="#9ca3af" />
                                        )}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p style={styles.errorText}>{errors.password}</p>
                                )}
                            </div>

                            {/* Forgot Password */}
                            <div style={styles.forgotPassword}>
                                <a href="#" className="forgot-link" style={styles.forgotLink}>
                                    Forgot password?
                                </a>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={submissionStatus.status === 'loading'}
                                className="submit-btn"
                                style={{
                                    ...styles.submitButton,
                                    ...(submissionStatus.status === 'loading' ? styles.submitButtonDisabled : {}),
                                }}
                            >
                                {submissionStatus.status === 'loading' ? (
                                    <div style={styles.spinner}></div>
                                ) : (
                                    'Sign In'
                                )}
                            </button>
                        </form>

                        {/* Sign Up Link */}
                        <div style={styles.signupSection}>
                            <span style={styles.signupText}>
                                Don't have an account?{' '}
                                <a href="/register" className="signup-link" style={styles.signupLink}>
                                    Sign Up
                                </a>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <p style={styles.footer}>
                    © 2025 CampusEvents. All rights reserved.
                </p>
            </div>
        </div>
    );
}

export default LoginPage;