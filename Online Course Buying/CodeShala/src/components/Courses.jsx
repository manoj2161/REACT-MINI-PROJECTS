const courses = [
    { name: "MERN Stack", price: "₹4999" },
    { name: "MEAN Stack", price: "₹4499" },
    { name: "Python Development", price: "₹2999" },
    { name: "Java Development", price: "₹3499" },
    { name: "Flutter App Development", price: "₹3999" },
    { name: "C++ Programming", price: "₹1999" },
];

function Courses() {
    return (
        <section id="courses">
            <h2 className="section-title">Explore Our Top Courses</h2>

            <div className="course-container">
                {courses.map((course, index) => (
                    <div className="course-card" key={index}>
                        <h3>{course.name}</h3>
                        <p>{course.price}</p>
                        <button>Buy Course</button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Courses;