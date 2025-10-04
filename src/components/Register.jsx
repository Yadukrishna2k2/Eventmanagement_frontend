import { registerStudent } from "../api";
import React, { useState } from 'react';
import { User, Mail, Phone, BookOpen, Hash, Lock, CheckCircle, ArrowLeft } from 'lucide-react';

function Register() {
    const [formData, setFormData] = useState({
        studentName: '',
        course: '',
        email: '',
        phoneNumber: '',
        username: '',
        password: '',
        admissionNo: ''
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.studentName.trim()) {
            newErrors.studentName = 'Student name is required';
        }

        if (!formData.course.trim()) {
            newErrors.course = 'Course is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!formData.phoneNumber.trim()) {
            newErrors.phoneNumber = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phoneNumber.replace(/\D/g, ''))) {
            newErrors.phoneNumber = 'Phone number must be 10 digits';
        }

        if (!formData.username.trim()) {
            newErrors.username = 'Username is required';
        } else if (formData.username.length < 4) {
            newErrors.username = 'Username must be at least 4 characters';
        }

        if (!formData.password.trim()) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (!formData.admissionNo.trim()) {
            newErrors.admissionNo = 'Admission number is required';
        }

        return newErrors;
    };

    const handleSubmit = async () => {
        const newErrors = validateForm();

        if (Object.keys(newErrors).length === 0) {
            try {
                const response = await registerStudent(formData);
                console.log("Success:", response);

                setSubmitted(true);

                setTimeout(() => {
                    setFormData({
                        studentName: '',
                        course: '',
                        email: '',
                        phoneNumber: '',
                        username: '',
                        password: '',
                        admissionNo: ''
                    });
                    setSubmitted(false);
                }, 3000);

            } catch (error) {
                alert(error.message || "Failed to register");
            }
        } else {
            setErrors(newErrors);
        }
    };



    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            position: 'relative'
        }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        body {
          font-family: 'Inter', sans-serif;
        }
        
        .input-field:focus {
          border-color: #667eea !important;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }
        
        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
        }
        
        .success-animation {
          animation: slideIn 0.5s ease-out;
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

            <a
                href="/"
                style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    transition: 'all 0.3s',
                    cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
                    e.currentTarget.style.transform = 'translateX(-2px)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                    e.currentTarget.style.transform = 'translateX(0)';
                }}
            >
                <ArrowLeft size={18} />
                Back to Home
            </a>

            <div style={{
                backgroundColor: 'white',
                borderRadius: '20px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                maxWidth: '600px',
                width: '100%',
                overflow: 'hidden'
            }}>
                <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    padding: '40px',
                    textAlign: 'center'
                }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        borderRadius: '50%',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        margin: '0 auto 20px'
                    }}>
                        <User size={40} />
                    </div>
                    <h1 style={{
                        fontSize: '32px',
                        fontWeight: '800',
                        marginBottom: '8px'
                    }}>Student Registration</h1>
                    <p style={{
                        fontSize: '16px',
                        opacity: 0.9
                    }}>Create your account to manage college events</p>
                </div>

                <div style={{ padding: '40px' }}>
                    {submitted ? (
                        <div className="success-animation" style={{
                            textAlign: 'center',
                            padding: '40px 20px'
                        }}>
                            <div style={{
                                width: '80px',
                                height: '80px',
                                backgroundColor: '#4caf50',
                                borderRadius: '50%',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                margin: '0 auto 20px'
                            }}>
                                <CheckCircle size={50} color="white" />
                            </div>
                            <h2 style={{
                                fontSize: '24px',
                                fontWeight: '700',
                                color: '#4caf50',
                                marginBottom: '12px'
                            }}>Registration Successful!</h2>
                            <p style={{
                                fontSize: '16px',
                                color: '#666'
                            }}>Your account has been created successfully.</p>
                        </div>
                    ) : (
                        <div>
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: '#333',
                                    marginBottom: '8px'
                                }}>
                                    Student Name <span style={{ color: '#f44336' }}>*</span>
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <User size={20} style={{
                                        position: 'absolute',
                                        left: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: '#666'
                                    }} />
                                    <input
                                        className="input-field"
                                        type="text"
                                        name="studentName"
                                        value={formData.studentName}
                                        onChange={handleInputChange}
                                        placeholder="Enter your full name"
                                        style={{
                                            width: '100%',
                                            padding: '12px 12px 12px 44px',
                                            fontSize: '14px',
                                            border: errors.studentName ? '2px solid #f44336' : '2px solid #e0e0e0',
                                            borderRadius: '8px',
                                            outline: 'none',
                                            transition: 'all 0.3s'
                                        }}
                                    />
                                </div>
                                {errors.studentName && (
                                    <p style={{ color: '#f44336', fontSize: '12px', marginTop: '4px' }}>
                                        {errors.studentName}
                                    </p>
                                )}
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <label style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: '#333',
                                    marginBottom: '8px'
                                }}>
                                    Course <span style={{ color: '#f44336' }}>*</span>
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <BookOpen size={20} style={{
                                        position: 'absolute',
                                        left: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: '#666'
                                    }} />
                                    <input
                                        className="input-field"
                                        type="text"
                                        name="course"
                                        value={formData.course}
                                        onChange={handleInputChange}
                                        placeholder="e.g., B.Tech Computer Science"
                                        style={{
                                            width: '100%',
                                            padding: '12px 12px 12px 44px',
                                            fontSize: '14px',
                                            border: errors.course ? '2px solid #f44336' : '2px solid #e0e0e0',
                                            borderRadius: '8px',
                                            outline: 'none',
                                            transition: 'all 0.3s'
                                        }}
                                    />
                                </div>
                                {errors.course && (
                                    <p style={{ color: '#f44336', fontSize: '12px', marginTop: '4px' }}>
                                        {errors.course}
                                    </p>
                                )}
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <label style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: '#333',
                                    marginBottom: '8px'
                                }}>
                                    Email ID <span style={{ color: '#f44336' }}>*</span>
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <Mail size={20} style={{
                                        position: 'absolute',
                                        left: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: '#666'
                                    }} />
                                    <input
                                        className="input-field"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="Enter your email address"
                                        style={{
                                            width: '100%',
                                            padding: '12px 12px 12px 44px',
                                            fontSize: '14px',
                                            border: errors.email ? '2px solid #f44336' : '2px solid #e0e0e0',
                                            borderRadius: '8px',
                                            outline: 'none',
                                            transition: 'all 0.3s'
                                        }}
                                    />
                                </div>
                                {errors.email && (
                                    <p style={{ color: '#f44336', fontSize: '12px', marginTop: '4px' }}>
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <label style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: '#333',
                                    marginBottom: '8px'
                                }}>
                                    Phone Number <span style={{ color: '#f44336' }}>*</span>
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <Phone size={20} style={{
                                        position: 'absolute',
                                        left: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: '#666'
                                    }} />
                                    <input
                                        className="input-field"
                                        type="tel"
                                        name="phoneNumber"
                                        value={formData.phoneNumber}
                                        onChange={handleInputChange}
                                        placeholder="Enter your phone number"
                                        style={{
                                            width: '100%',
                                            padding: '12px 12px 12px 44px',
                                            fontSize: '14px',
                                            border: errors.phoneNumber ? '2px solid #f44336' : '2px solid #e0e0e0',
                                            borderRadius: '8px',
                                            outline: 'none',
                                            transition: 'all 0.3s'
                                        }}
                                    />
                                </div>
                                {errors.phoneNumber && (
                                    <p style={{ color: '#f44336', fontSize: '12px', marginTop: '4px' }}>
                                        {errors.phoneNumber}
                                    </p>
                                )}
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <label style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: '#333',
                                    marginBottom: '8px'
                                }}>
                                    Username <span style={{ color: '#f44336' }}>*</span>
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <User size={20} style={{
                                        position: 'absolute',
                                        left: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: '#666'
                                    }} />
                                    <input
                                        className="input-field"
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleInputChange}
                                        placeholder="Choose a username"
                                        style={{
                                            width: '100%',
                                            padding: '12px 12px 12px 44px',
                                            fontSize: '14px',
                                            border: errors.username ? '2px solid #f44336' : '2px solid #e0e0e0',
                                            borderRadius: '8px',
                                            outline: 'none',
                                            transition: 'all 0.3s'
                                        }}
                                    />
                                </div>
                                {errors.username && (
                                    <p style={{ color: '#f44336', fontSize: '12px', marginTop: '4px' }}>
                                        {errors.username}
                                    </p>
                                )}
                            </div>

                            <div style={{ marginBottom: '24px' }}>
                                <label style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: '#333',
                                    marginBottom: '8px'
                                }}>
                                    Password <span style={{ color: '#f44336' }}>*</span>
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <Lock size={20} style={{
                                        position: 'absolute',
                                        left: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: '#666'
                                    }} />
                                    <input
                                        className="input-field"
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        placeholder="Create a strong password"
                                        style={{
                                            width: '100%',
                                            padding: '12px 12px 12px 44px',
                                            fontSize: '14px',
                                            border: errors.password ? '2px solid #f44336' : '2px solid #e0e0e0',
                                            borderRadius: '8px',
                                            outline: 'none',
                                            transition: 'all 0.3s'
                                        }}
                                    />
                                </div>
                                {errors.password && (
                                    <p style={{ color: '#f44336', fontSize: '12px', marginTop: '4px' }}>
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <div style={{ marginBottom: '32px' }}>
                                <label style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: '#333',
                                    marginBottom: '8px'
                                }}>
                                    Admission Number <span style={{ color: '#f44336' }}>*</span>
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <Hash size={20} style={{
                                        position: 'absolute',
                                        left: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: '#666'
                                    }} />
                                    <input
                                        className="input-field"
                                        type="text"
                                        name="admissionNo"
                                        value={formData.admissionNo}
                                        onChange={handleInputChange}
                                        placeholder="Enter your admission number"
                                        style={{
                                            width: '100%',
                                            padding: '12px 12px 12px 44px',
                                            fontSize: '14px',
                                            border: errors.admissionNo ? '2px solid #f44336' : '2px solid #e0e0e0',
                                            borderRadius: '8px',
                                            outline: 'none',
                                            transition: 'all 0.3s'
                                        }}
                                    />
                                </div>
                                {errors.admissionNo && (
                                    <p style={{ color: '#f44336', fontSize: '12px', marginTop: '4px' }}>
                                        {errors.admissionNo}
                                    </p>
                                )}
                            </div>

                            <button
                                className="submit-btn"
                                onClick={handleSubmit}
                                style={{
                                    width: '100%',
                                    padding: '14px',
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    color: 'white',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s'
                                }}
                            >
                                Register Now
                            </button>

                            <p style={{
                                textAlign: 'center',
                                marginTop: '20px',
                                fontSize: '14px',
                                color: '#666'
                            }}>
                                Already have an account? <a href="#" style={{ color: '#667eea', fontWeight: '600', textDecoration: 'none' }}>Sign In</a>
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Register;