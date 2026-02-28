import React from "react"
import { useState } from "react"
import QuestionDisplay from "./QuestionDisplay.jsx"

function App() {
    const [file, setFile] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [solutions, setSolutions] = useState([]);
    const [loading, setLoading] = useState(false);

    const filteredStrings = (lst) => {
        return lst.map(q =>
            q
                // 1) Remove leading newline(s)
                .replace(/^\n+/, "")
    
                // 2) Remove "SECTION {x}" at the start
                .replace(/^SECTION\s+\w+\s*/i, "")

                // Replace : if present
                .replace(/^:+/, "")

                // 1') Remove leading newline(s) again
                .replace(/^\n+/, "")
    
                // 3) Remove "Question {x}:" at the start
                .replace(/^Question\s+\d+\s*:\s*/i, "")

                // 1'') Remove leading newline(s) again
                .replace(/^\n+/, "")
    
                // Trim leftover whitespace
                .trim()
        )
        // 4) Filter out empty strings
        .filter(q => q.length > 0);
    }

    const uploadFile = async () => {
        if (file === null) {
            alert("Please upload a file");
            return;
        }

        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("file", file);
            const res = await fetch("http://localhost:3001/file", {
                method: "POST",
                body: formData
            });

            if (res.status >= 500) {
                alert("Unstable connection"); // Blame it on the user
                return;
            }
            const data = await res.json();
            const rawText = data.content;

            const [rawQuestions, rawSolutions] = rawText.split("===SECTION_BREAK===");
            // Split further by specific separator
            let splitQuestions = rawQuestions.split("---QUESTION_END---");
            let splitSolutions = rawSolutions.split("---SOLUTION_END---");

            splitQuestions = filteredStrings(splitQuestions);
            splitSolutions = filteredStrings(splitSolutions);

            if (splitQuestions.length === 0 || splitSolutions.length === 0 || splitQuestions.length !== splitSolutions.length) {
                alert("Bad PDF"); // Blame user again
                return;
            }

            setQuestions(splitQuestions);
            setSolutions(splitSolutions);
            console.log(splitQuestions);
            console.log(splitSolutions);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="app-wrapper">
            {/* ===== HEADER ===== */}
            <header className="app-header">
                <div className="header-content">
                    <h1 className="app-title">Question Generator</h1>
                    <p className="app-subtitle">AI-Powered Study Tool - Convert your PDFs into practice questions instantly</p>
                </div>
            </header>

            {/* ===== MAIN CONTENT ===== */}
            <main className="app-main">
                <div className="content-container">
                    {/* ===== UPLOAD SECTION ===== */}
                    <section className="upload-card">
                        <div className="card-header">
                            <h2>Upload Your PDF</h2>
                            <p className="card-description">Select a PDF file to generate practice questions</p>
                        </div>
                        
                        <div className="upload-content">
                            <input
                                type="file"
                                onChange={e => setFile(e.target.files[0])}
                                accept=".pdf"
                                disabled={loading}
                                className="file-input"
                            />
                            <button
                                onClick={uploadFile}
                                disabled={loading}
                                className="btn btn-primary btn-large"
                            >
                                {loading ? "Generating..." : "Generate Questions"}
                            </button>
                        </div>
                    </section>

                    {/* ===== QUESTIONS SECTION ===== */}
                    {questions.length > 0 && (
                        <section className="questions-section">
                            <QuestionDisplay n={questions.length} questions={questions} solutions={solutions} />
                        </section>
                    )}
                </div>
            </main>

            {/* ===== FOOTER ===== */}
            <footer className="app-footer">
                <div className="footer-content">
                    <p>&copy; 2026 Question Generator. Powered by AI.</p>
                    <p className="footer-text">Making learning smarter, one question at a time.</p>
                </div>
            </footer>
        </div>
    )
}

export default App
