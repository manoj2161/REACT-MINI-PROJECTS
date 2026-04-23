function Pricing() {
    return (
        <section id="pricing">
            <h2 className="section-title">Flexible Pricing Plans</h2>

            <div className="pricing">
                <div className="plan">
                    <h3>Basic</h3>
                    <p>₹1999</p>
                    <p>Access to 1 Course</p>
                </div>

                <div className="plan">
                    <h3>Pro</h3>
                    <p>₹4999</p>
                    <p>Access to 4 Courses</p>
                </div>

                <div className="plan">
                    <h3>Ultimate</h3>
                    <p>₹7999</p>
                    <p>All Courses + AI Assistant</p>
                </div>
            </div>
        </section>
    );
}

export default Pricing;