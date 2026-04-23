import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Courses from "./components/Courses";
import Pricing from "./components/Pricing";
import About from "./components/About";
import Contact from "./components/Contact";
import Chatbot from "./components/Chatbot";
import Login from "./components/Login";
import Signup from "./components/Signup";
import "./App.css";

const HomePage = ({ user, setUser }) => (
    <>
        <Header user={user} setUser={setUser} />
        <Hero user={user} />
        <Courses />
        <Pricing />
        <About />
        <Contact />
        <Chatbot />
    </>
);

function App() {
    const [user, setUser] = useState(null);

    return (
        <Routes>
            <Route path="/" element={<HomePage user={user} setUser={setUser} />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/signup" element={<Signup />} />
        </Routes>
    )
}

export default App