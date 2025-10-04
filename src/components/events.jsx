import React, { useState } from 'react';
import { Calendar, Users, Trophy, Clock, ArrowRight, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

function events() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const upcomingEvents = [
        {
            id: 1,
            title: "Tech Symposium 2025",
            date: "Oct 15, 2025",
            category: "Technical",
            attendees: 250,
            image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=250&fit=crop"
        },
        {
            id: 2,
            title: "Cultural Fest",
            date: "Oct 22, 2025",
            category: "Cultural",
            attendees: 500,
            image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=250&fit=crop"
        },
        {
            id: 3,
            title: "Career Fair 2025",
            date: "Nov 5, 2025",
            category: "Career",
            attendees: 300,
            image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=250&fit=crop"
        }
    ];

    const features = [
        {
            icon: <Calendar size={40} />,
            title: "Easy Event Creation",
            description: "Create and manage events with our intuitive interface"
        },
        {
            icon: <Users size={40} />,
            title: "Student Registration",
            description: "Seamless registration process for all participants"
        },
        {
            icon: <Trophy size={40} />,
            title: "Track Participation",
            description: "Monitor attendance and engagement in real-time"
        },
        {
            icon: <Clock size={40} />,
            title: "Real-time Updates",
            description: "Get instant notifications about event changes"
        }
    ];

    const styles = {
        container: {
            minHeight: '100vh',
            backgroundColor: '#ffffff',
        },
        nav: {
            backgroundColor: 'white',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
        },
        navContainer: {
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 16px',
        },
        navContent: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '64px',
        },
        logo: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
        },
        logoText: {
            fontSize: '20px',
            fontWeight: '800',
            color: '#1976d2',
        },
        navLinks: {
            display: 'flex',
            gap: '32px',
        },
        navLink: {
            color: '#1976d2',
            textDecoration: 'none',
            fontWeight: '600',
        },
        navLinkSecondary: {
            color: '#666',
            textDecoration: 'none',
            fontWeight: '500',
        },
        navButtons: {
            display: 'flex',
            gap: '12px',
        },
        menuButton: {
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
        },
        mobileMenu: {
            display: 'flex',
            flexDirection: 'column',
            padding: '16px 0',
            gap: '8px',
        },
        mobileLink: {
            color: '#333',
            textDecoration: 'none',
            padding: '12px 0',
            fontWeight: '500',
        },
        btn: {
            padding: '10px 24px',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '14px',
        },
        btnLarge: {
            padding: '14px 32px',
            fontSize: '16px',
        },
        hero: {
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '120px 16px',
            textAlign: 'center',
        },
        heroContent: {
            maxWidth: '900px',
            margin: '0 auto',
        },
        heroTitle: {
            fontSize: '56px',
            fontWeight: '800',
            marginBottom: '24px',
            lineHeight: '1.2',
        },
        heroTitleAccent: {
            color: '#fff',
            display: 'block',
            marginTop: '8px',
        },
        heroSubtitle: {
            fontSize: '20px',
            marginBottom: '40px',
            opacity: 0.95,
            lineHeight: '1.6',
        },
        heroButtons: {
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            flexWrap: 'wrap',
        },
        features: {
            padding: '80px 16px',
            backgroundColor: '#f5f5f5',
        },
        sectionTitle: {
            fontSize: '42px',
            fontWeight: '800',
            textAlign: 'center',
            marginBottom: '16px',
            color: '#1a1a1a',
        },
        sectionSubtitle: {
            fontSize: '18px',
            textAlign: 'center',
            marginBottom: '64px',
            color: '#666',
        },
        featuresGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '32px',
            maxWidth: '1280px',
            margin: '0 auto',
        },
        featureCard: {
            backgroundColor: 'white',
            padding: '32px',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        },
        featureIcon: {
            color: '#1976d2',
            marginBottom: '16px',
            display: 'flex',
            justifyContent: 'center',
        },
        featureTitle: {
            fontSize: '20px',
            fontWeight: '700',
            marginBottom: '12px',
            color: '#1a1a1a',
        },
        featureDescription: {
            fontSize: '14px',
            color: '#666',
            lineHeight: '1.6',
        },
        events: {
            padding: '80px 16px',
        },
        eventsGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
            maxWidth: '1280px',
            margin: '0 auto',
        },
        eventCard: {
            backgroundColor: 'white',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        },
        eventImage: {
            width: '100%',
            height: '200px',
            objectFit: 'cover',
        },
        eventContent: {
            padding: '24px',
        },
        eventCategory: {
            display: 'inline-block',
            padding: '6px 16px',
            backgroundColor: '#e3f2fd',
            color: '#1976d2',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600',
            marginBottom: '16px',
        },
        eventTitle: {
            fontSize: '20px',
            fontWeight: '700',
            marginBottom: '12px',
            color: '#1a1a1a',
        },
        eventInfo: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#666',
            marginBottom: '16px',
            fontSize: '14px',
        },
        eventDate: {
            fontSize: '14px',
        },
        eventFooter: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        eventAttendees: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#666',
            fontSize: '14px',
        },
        eventButton: {
            color: '#1976d2',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '14px',
        },
        viewAllContainer: {
            textAlign: 'center',
            marginTop: '48px',
        },
        cta: {
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '80px 16px',
            textAlign: 'center',
        },
        ctaContent: {
            maxWidth: '800px',
            margin: '0 auto',
        },
        ctaTitle: {
            fontSize: '42px',
            fontWeight: '800',
            marginBottom: '24px',
        },
        ctaSubtitle: {
            fontSize: '18px',
            marginBottom: '40px',
            opacity: 0.95,
            lineHeight: '1.6',
        },
        footer: {
            backgroundColor: '#1a1a1a',
            color: 'white',
            padding: '48px 16px',
        },
        footerGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '32px',
            maxWidth: '1280px',
            margin: '0 auto',
            marginBottom: '32px',
        },
        footerLogo: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '16px',
        },
        footerLogoText: {
            fontSize: '20px',
            fontWeight: '800',
        },
        footerText: {
            fontSize: '14px',
            color: '#999',
            lineHeight: '1.6',
        },
        footerTitle: {
            fontSize: '18px',
            fontWeight: '700',
            marginBottom: '16px',
        },
        footerLinks: {
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
        },
        footerLink: {
            color: '#999',
            textDecoration: 'none',
            fontSize: '14px',
            transition: 'color 0.3s',
        },
        footerBottom: {
            borderTop: '1px solid #333',
            paddingTop: '24px',
            textAlign: 'center',
            maxWidth: '1280px',
            margin: '0 auto',
        },
        footerCopy: {
            fontSize: '14px',
            color: '#999',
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
        
        body {
          font-family: 'Inter', sans-serif;
        }
        
        .nav-link {
          transition: color 0.3s;
        }
        
        .nav-link:hover {
          color: #1976d2;
        }
        
        .btn-primary {
          background-color: #1976d2;
          color: white;
        }
        
        .btn-primary:hover {
          background-color: #1565c0;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(25, 118, 210, 0.3);
        }
        
        .btn-white {
          background-color: white;
          color: #1976d2;
        }
        
        .btn-white:hover {
          background-color: #f5f5f5;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .feature-card {
          transition: all 0.3s;
        }
        
        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }
        
        .event-card {
          transition: all 0.3s;
        }
        
        .event-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
        }
        
        .footer-link:hover {
          color: white;
        }
        
        .event-button:hover {
          color: #1565c0;
        }
        
        @media (max-width: 768px) {
          .nav-links, .nav-buttons {
            display: none;
          }
          
          .menu-button {
            display: block !important;
          }
          
          .hero-title {
            font-size: 36px !important;
          }
          
          .section-title {
            font-size: 32px !important;
          }
        }
      `}</style>

            {/* Navigation */}
            <nav style={styles.nav}>
                <div style={styles.navContainer}>
                    <div style={styles.navContent}>
                        <div style={styles.logo}>
                            <Calendar size={32} color="#1976d2" />
                            <span style={styles.logoText}>CampusEvents</span>
                        </div>

                        <div className="nav-links" style={styles.navLinks}>
                            <a href="#home" className="nav-link" style={styles.navLink}>Home</a>
                            <a href="/events" className="nav-link" style={styles.navLinkSecondary}>Events</a>
                            <a href="/about" className="nav-link" style={styles.navLinkSecondary}>About</a>
                            <a href="/contact" className="nav-link" style={styles.navLinkSecondary}>Contact</a>
                        </div>

                        <div className="nav-buttons" style={styles.navButtons}>
                            <Link to="/login">
                                <button style={{ ...styles.btn, color: '#1976d2', background: 'transparent' }}>
                                    Sign In
                                </button>
                            </Link>
                            <Link to="/register">
                                <button className="btn-primary" style={styles.btn}>
                                    Register
                                </button>
                            </Link>
                        </div>

                        <button
                            className="menu-button"
                            style={styles.menuButton}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>

                    {mobileMenuOpen && (
                        <div style={styles.mobileMenu}>
                            <a href="#home" style={styles.mobileLink}>Home</a>
                            <a href="#events" style={styles.mobileLink}>Events</a>
                            <a href="#about" style={styles.mobileLink}>About</a>
                            <a href="#contact" style={styles.mobileLink}>Contact</a>
                            <div className="nav-buttons" style={styles.navButtons}>
                                <Link to="/login">
                                    <button style={{ ...styles.btn, color: '#1976d2', background: 'transparent' }}>
                                        Sign In
                                    </button>
                                </Link>
                                <Link to="/register">
                                    <button className="btn-primary" style={styles.btn}>
                                        Register
                                    </button>
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </nav >

            {/* Hero Section */}
            < section style={styles.hero} >
                <div style={styles.heroContent}>
                    <h1 className="hero-title" style={styles.heroTitle}>
                        Manage College Events<br />
                        <span style={styles.heroTitleAccent}>All in One Place</span>
                    </h1>
                    <p style={styles.heroSubtitle}>
                        Streamline event organization, registration, and participation tracking for your campus community
                    </p>
                    <div style={styles.heroButtons}>
                        <button className="btn-white" style={{ ...styles.btn, ...styles.btnLarge, display: 'flex', alignItems: 'center', gap: '8px' }}>
                            Explore Events
                            <ArrowRight size={20} />
                        </button>
                        <button style={{ ...styles.btn, ...styles.btnLarge, border: '2px solid white', color: 'white', background: 'transparent' }}>
                            Create Event
                        </button>
                    </div>
                </div>
            </section >

            {/* Features Section */}
            < section style={styles.features} >
                <h2 className="section-title" style={styles.sectionTitle}>Why Choose Us?</h2>
                <p style={styles.sectionSubtitle}>Everything you need to manage campus events efficiently</p>

                <div style={styles.featuresGrid}>
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card" style={styles.featureCard}>
                            <div style={styles.featureIcon}>
                                {feature.icon}
                            </div>
                            <h3 style={styles.featureTitle}>{feature.title}</h3>
                            <p style={styles.featureDescription}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section >

            {/* Upcoming Events Section */}
            < section style={styles.events} >
                <h2 className="section-title" style={styles.sectionTitle}>Upcoming Events</h2>
                <p style={styles.sectionSubtitle}>Don't miss out on these exciting campus events</p>

                <div style={styles.eventsGrid}>
                    {upcomingEvents.map((event) => (
                        <div key={event.id} className="event-card" style={styles.eventCard}>
                            <img src={event.image} alt={event.title} style={styles.eventImage} />
                            <div style={styles.eventContent}>
                                <span style={styles.eventCategory}>{event.category}</span>
                                <h3 style={styles.eventTitle}>{event.title}</h3>
                                <div style={styles.eventInfo}>
                                    <Clock size={16} />
                                    <span style={styles.eventDate}>{event.date}</span>
                                </div>
                                <div style={styles.eventFooter}>
                                    <div style={styles.eventAttendees}>
                                        <Users size={16} />
                                        <span>{event.attendees} attending</span>
                                    </div>
                                    <button className="event-button" style={styles.eventButton}>View Details</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={styles.viewAllContainer}>
                    <button className="btn-primary" style={{ ...styles.btn, ...styles.btnLarge }}>
                        View All Events
                    </button>
                </div>
            </section >

            {/* CTA Section */}
            < section style={styles.cta} >
                <div style={styles.ctaContent}>
                    <h2 style={styles.ctaTitle}>Ready to Get Started?</h2>
                    <p style={styles.ctaSubtitle}>
                        Join thousands of students already using our platform to discover and manage events
                    </p>
                    <button className="btn-white" style={{ ...styles.btn, ...styles.btnLarge }}>
                        Create Your Account
                    </button>
                </div>
            </section >

            {/* Footer */}
            < footer style={styles.footer} >
                <div style={styles.footerGrid}>
                    <div>
                        <div style={styles.footerLogo}>
                            <Calendar size={32} color="#667eea" />
                            <span style={styles.footerLogoText}>CampusEvents</span>
                        </div>
                        <p style={styles.footerText}>Making college events accessible to everyone</p>
                    </div>
                    <div>
                        <h3 style={styles.footerTitle}>Quick Links</h3>
                        <div style={styles.footerLinks}>
                            <a href="#" className="footer-link" style={styles.footerLink}>About Us</a>
                            <a href="#" className="footer-link" style={styles.footerLink}>Events</a>
                            <a href="#" className="footer-link" style={styles.footerLink}>Contact</a>
                        </div>
                    </div>
                    <div>
                        <h3 style={styles.footerTitle}>Support</h3>
                        <div style={styles.footerLinks}>
                            <a href="#" className="footer-link" style={styles.footerLink}>Help Center</a>
                            <a href="#" className="footer-link" style={styles.footerLink}>Terms of Service</a>
                            <a href="#" className="footer-link" style={styles.footerLink}>Privacy Policy</a>
                        </div>
                    </div>
                    <div>
                        <h3 style={styles.footerTitle}>Connect</h3>
                        <div style={styles.footerLinks}>
                            <a href="#" className="footer-link" style={styles.footerLink}>Facebook</a>
                            <a href="#" className="footer-link" style={styles.footerLink}>Twitter</a>
                            <a href="#" className="footer-link" style={styles.footerLink}>Instagram</a>
                        </div>
                    </div>
                </div>
                <div style={styles.footerBottom}>
                    <p style={styles.footerCopy}>© 2025 CampusEvents. All rights reserved.</p>
                </div>
            </footer >
        </div >
    );
}

export default events;