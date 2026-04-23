function Hero({ user }) {
    return (
        <section className="hero">
            <h1>{user ? `Welcome Back, ${user.name}!` : "Learn Programming & Build Your Career"}</h1>
            <p>
                {user ? "Ready to continue your learning journey with our expert-led courses?" : "Master MERN, MEAN, Python, Java, Flutter and C++ with industry experts."}
            </p>

            <button>{user ? "Continue Learning" : "Explore Courses"}</button>
        </section>
    );
}

export default Hero;