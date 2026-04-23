import axios from "axios";
import { useState } from "react";

function Chatbot() {

    const [message, setMessage] = useState("")
    const [reply, setReply] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const sendMessage = async () => {
        if (!message) return;
        setLoading(true);
        setError("");

        try {
            const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
            const response = await axios.post(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
                {
                    contents: [
                        {
                            parts: [{ text: message }]
                        }
                    ]
                }
            )

            if (response.data.candidates && response.data.candidates[0].content.parts[0].text) {
                setReply(response.data.candidates[0].content.parts[0].text)
            } else {
                setError("Unexpected response format from AI.")
            }
        } catch (err) {
            console.error(err);
            setError("Failed to get response from AI. Please check your API key or connection.")
        } finally {
            setLoading(false);
        }
    }

    return (

        <div className="chatbot">

            <h3>AI Course Assistant</h3>

            <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask which course is best for you..."
            />

            <button onClick={sendMessage} disabled={loading}>
                {loading ? "Thinking..." : "Ask AI"}
            </button>

            {error && <p style={{ color: "var(--secondary)", fontSize: "0.8rem" }}>{error}</p>}
            <p>{reply}</p>

        </div>

    )

}

export default Chatbot