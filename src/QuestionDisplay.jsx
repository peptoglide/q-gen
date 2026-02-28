import React from "react"
import { useState } from "react"
import MathRenderer from "./MathRenderer"

const QuestionDisplay = (props) => {
    const [curId, setCurId] = useState(0);
    if (props.n === 0) return;
    
    const isFirstQuestion = curId === 0;
    const isLastQuestion = curId === props.n - 1;

    return (
        <div className="question-display">
            {/* ===== NAVIGATION CONTROLS ===== */}
            <div className="navigation-controls">
                <button
                    onClick={() => setCurId((curId - 1 + props.n) % props.n)}
                    className="btn btn-secondary"
                    title="Go to previous question"
                >
                    ← Previous
                </button>
                
                <div className="question-counter">
                    <span className="counter-text">Question <strong>{curId + 1}</strong> of <strong>{props.n}</strong></span>
                </div>
                
                <button
                    onClick={() => setCurId((curId + 1) % props.n)}
                    className="btn btn-secondary"
                    title="Go to next question"
                >
                    Next →
                </button>
            </div>

            {/* ===== QUESTION CARD ===== */}
            <div className="question-card">
                <div className="card-header">
                    <h3>Question</h3>
                </div>
                <div className="card-body">
                    <MathRenderer latex={props.questions[curId]} />
                </div>
            </div>

            {/* ===== SOLUTION CARD ===== */}
            <div className="solution-card">
                <div className="card-header">
                    <h3>Solution</h3>
                </div>
                <div className="card-body">
                    <MathRenderer latex={props.solutions[curId]} />
                </div>
            </div>
        </div>
    )
}

export default QuestionDisplay