import React from "react"
import { useState } from "react"
import QuestionDisplay from "./QuestionDisplay.jsx"

function App() {
    const [file, setFile] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [solutions, setSolutions] = useState([]);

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
    }

    return (
        <div>
            <input type="file"
            onChange={e => setFile(e.target.files[0])} 
            /> <br />
            <button onClick={uploadFile}>Generate!</button>

            <QuestionDisplay n={questions.length} questions={questions} solutions={solutions} />
        </div>
    )
}

export default App
