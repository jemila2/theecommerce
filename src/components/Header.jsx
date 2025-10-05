import { Link } from "react-router-dom";

const Header = () => {
    // Inline styles
    const styles = {
        headerContainer: {
            width: '100%'
        },
        topNav: {
            display: 'flex',
            background: '#84cc16',
            padding: '0.25rem',
            justifyContent: 'space-between',
            paddingLeft: '3.5rem',
            paddingRight: '7.5rem',
            color: 'white',
            fontWeight: 'bold'
        },
        mainNav: {
            background: 'white',
            padding: '1rem'
        },
        navContainer: {
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingLeft: '2.5rem'
        },
        logo: {
            color: '#84cc16',
            fontSize: '1.5rem',
            fontWeight: 'bold'
        },
        navList: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1.75rem',
            color: 'black',
            listStyle: 'none',
            margin: 0,
            padding: 0
        },
        navItem: {
            listStyle: 'none'
        },
        navLink: {
            textDecoration: 'none',
            color: 'inherit',
            transition: 'color 0.2s ease'
        },
        cartContainer: {
            display: 'flex',
            gap: '0.25rem',
            alignItems: 'center'
        },
        cartIcon: {
            width: '24px',
            height: '24px',
            background: '#84cc16',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '0.75rem',
            fontWeight: 'bold',
            textDecoration: 'none'
        },
        cartCount: {
            color: '#84cc16',
            fontWeight: 'bold',
            textDecoration: 'none'
        }
    };

    // Media queries
    const mediaQueries = `
        @media (max-width: 768px) {
            .top-nav {
                flex-direction: column;
                align-items: center;
                gap: 0.5rem;
                padding: 0.5rem;
            }
            .nav-container {
                flex-direction: column;
                gap: 1rem;
                padding-left: 0;
            }
            .logo {
                font-size: 1.25rem;
            }
            .nav-list {
                flex-direction: column;
                gap: 1rem;
            }
        }
        .nav-link:hover {
            color: #84cc16;
        }
    `;

    return (
        <>
            <style>{mediaQueries}</style>
            <div style={styles.headerContainer}>
                {/* Top Navigation */}
                <nav style={styles.topNav} className="top-nav">
                    <p>+ 1235 2355 98</p>
                    <p>YOUREMAIL@EMAIL.COM</p>
                    <p>3-5 BUSINESS DAYS DELIVERY & FREE RETURNS</p>
                </nav>
                
                {/* Main Navigation */}
                <div style={styles.mainNav}>
                    <nav style={styles.navContainer} className="nav-container">
                        <h1 style={styles.logo} className="logo">VEGEFOODS</h1>
                        <ul style={styles.navList} className="nav-list">
                            <li style={styles.navItem}>
                                <Link to="/" style={styles.navLink} className="nav-link">Home</Link>
                            </li>
                            <li style={styles.navItem}>
                                <Link to="/Shop" style={styles.navLink} className="nav-link">Shop</Link>
                            </li>
                            <li style={styles.navItem}>
                                <Link to="/Contact-us" style={styles.navLink} className="nav-link">Contact</Link>
                            </li>
                            <li style={styles.navItem}>
                                <Link to="/About-us" style={styles.navLink} className="nav-link">About Us</Link>
                            </li>
                            <li style={styles.navItem}>
                                <Link to="/Blog" style={styles.navLink} className="nav-link">Blog</Link>
                            </li>
                            
                         
                        </ul>
                    </nav>
                </div>
            </div>
        </>
    );
}

export default Header;