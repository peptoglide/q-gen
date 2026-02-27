# Question Generator

Upload study material, get back questions.

This project is still in beta. Beware of ridiculous setup work

## Setup

1. Download node.js. This can be done by googling how to download node.js.

2. Clone this git repository. With node.js, run:
- `npm install @google/genai @google/generative-ai cors dotenv express multer react react-dom`

3. It should then be sufficient to run the frontend with `npm run dev`

4. Setup the backend: 
- Enter the folder `backend`. Create a file and name it `.env`. Add a single line: `GEMINI_API_KEY = "YOUR_API_KEY"`. 
Since this project is not to be deployed at scale yet, no API key will be provided, make your own.

5. Then run `node server.js`

Setup work should be complete, enjoy the barebone website for now.

## How to use

1. Upload a pdf file to the website through the button _Upload_
2. Click _Generate_. Wait a while
3. When you have the questions, scroll with _Next_ or _Previous_
