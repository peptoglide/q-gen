import React from "react"
import { useState } from "react"
import MathRenderer from "./MathRenderer"

const QuestionDisplay = (props) => {
    const [curId, setCurId] = useState(0);
    if (props.n === 0) return;
    
    return (
        <div>
            <button onClick={() => setCurId((curId + 1) % props.n)}>Next</button>
            <button onClick={() => setCurId((curId - 1 + props.n) % props.n)}>Previous</button>
            <br />

            <h4>Question</h4>
            <MathRenderer latex={props.questions[curId]} />
            <h4>Solution</h4>
            <MathRenderer latex={props.solutions[curId]} />
        </div>
    )
}

export default QuestionDisplay