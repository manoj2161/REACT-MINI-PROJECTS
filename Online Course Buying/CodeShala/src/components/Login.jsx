import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login({ setUser }) {
    const [name, setName] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (name) {
            setUser({ name });
            navigate("/");
        } else {
            alert("Please enter your name to login!");
        }
    };

    return (
        <div className="auth">
            <Link to="/" className="back-link">← Back to Home</Link>
            <h2>Login to CodeShala</h2>

            <form onSubmit={handleLogin} style={{ width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input 
                    type="text" 
                    placeholder="Enter your name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input type="email" placeholder="Email (any)" />
                <input type="password" placeholder="Password (any)" />

                <button type="submit">Login</button>
            </form>
            <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
        </div>
    );
}

export default Login;