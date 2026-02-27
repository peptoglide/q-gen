import express from "express";
import cors from "cors";
import multer from "multer";
import { GoogleGenAI, createUserContent, createPartFromUri } from "@google/genai";

import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenAI({});

const app = express();
const PORT = 3001;
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

app.get("/api", (req, res) => {
    res.send("Running");
});

async function genQuestions(filePath) {
    console.log(filePath);
    const uploadRes = await genAI.files.upload({
        file: filePath,
        config: {
            mimeType: "application/pdf"
        }
    });

    const fileText = await genAI.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
            createUserContent([
                `This is a scanned PDF. Read the PDF given, and generate questions similar to ones found in it.
                You will respond in EXACTLY 2 sections. Each section must be separated from the next by putting '===SECTION_BREAK===' on its own line. Do not include this separator anywhere except between the 2 sections.

                IMPORTANT: Respond in the SAME language as the provided material. Detect the language and generate all content in that language. Use the knowledge from the material to generate questions and answers, but do NOT output what you learned.

                (Do not include this) SECTION 1: Exactly 5 Questions
                Generate EXACTLY 5 practice questions in the same language as the material. DO NOT include answers or explanations in this section.
                For mathematical expressions and complex structures:
                - Use inline math ($...$) for short expressions with 1-2 operators
                - Use display math ($$...$$) for complex equations, multi-line expressions, matrices, and array environments like \\begin{{array}}...\\end{{array}}
                - Use proper LaTeX syntax for all mathematical content.
                Format (Use the correct language for the format):
                Question 1: [question text]
                ---QUESTION_END---
                Question 2: [question text]
                ---QUESTION_END---
                etc.
                Separate each question with ---QUESTION_END---
                [END OF SECTION 1 - next line should be ===SECTION_BREAK===]

                (Do not include this) SECTION 2: Answers and Explanations
                Provide the answer and brief explanation for each of the {num_questions} questions above, in the same language as the material.
                For mathematical expressions and complex structures:
                - Use inline math ($...$) for short expressions with 1-2 operators
                - Use display math ($$...$$) for complex equations, multi-line expressions, matrices, and array environments like \\begin{{array}}...\\end{{array}}
                - Use proper LaTeX syntax for all mathematical content.
                Format (Use the correct language for the format) each as:
                Question 1: [answer]
                Explanation: [brief explanation]
                ---SOLUTION_END---
                Question 2: [answer]
                Explanation: [brief explanation]
                ---SOLUTION_END---
                etc.
                Separate each solution with ---SOLUTION_END---`,
                createPartFromUri(uploadRes.uri, uploadRes.mimeType)
            ])
        ]
    });
    return fileText.text;
}

app.post("/file", upload.single("file"), async (req, res) => {
    try {
        const filePath = req.file.path;
        const fileText = await genQuestions(filePath);
        console.log(fileText);

        res.status(201).json({ content: fileText });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Upload failed" });
    }
});


app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`)
})