import { Link } from "react-router-dom";

function Header({ user, setUser }) {
    return (
        <nav className="navbar">
            <div className="logo"><h2>CodeShala</h2></div>

            <ul>
                <li><Link to="/">Home</Link></li>
                <li><a href="#courses">Courses</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
                {!user ? (
                    <>
                        <li><Link to="/login" className="login-btn">Login</Link></li>
                        <li><Link to="/signup" className="signup-btn">Sign Up</Link></li>
                    </>
                ) : (
                    <li><button onClick={() => setUser(null)} className="login-btn">Logout</button></li>
                )}
            </ul>
        </nav>
    );
}

export default Header;