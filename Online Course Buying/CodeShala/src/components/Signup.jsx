import { useNavigate, Link } from "react-router-dom";

function Signup() {
    const navigate = useNavigate();

    const handleSignup = (e) => {
        e.preventDefault();
        // Simulate account creation
        alert("Account created successfully! Please login.");
        navigate("/login");
    };

    return (
        <div className="auth">
            <Link to="/" className="back-link">← Back to Home</Link>
            <h2>Create Your Account</h2>

            <form onSubmit={handleSignup} style={{ width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input type="text" placeholder="Full Name" required />
                <input type="email" placeholder="Email Address" required />
                <input type="password" placeholder="Password" required />

                <button type="submit">Create Account</button>
            </form>
            <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
    );
}

export default Signup;
