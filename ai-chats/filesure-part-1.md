CIN checker
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.  
Send your work
We need all four, and every link must open for anyone without signing in. We test each link when you press Send and tell you which one to fix. You can send only once.
The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:
- What you built. Open the page and use it, the way a customer would.
- The decisions you made. What did you choose, and why? What did you decide against?
- How you steered the AI. What did you ask for, and where did you have to change its direction?
- What the AI got wrong. Show us a real example.
- How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

Live page

The working page, open to anyone. Not a file and not localhost

GitHub repository

It must be public. We read your code from here, so push all of it

Your AI chats

Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent

0 of 10 links

Video

YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen, face and voice. Share it so anyone with the link can watch

Anything we should know? optional

0 of 600 characters

I have read how to make the video and I followed it: I explain my project in my own words, and I don’t read from a script

My video shows my screen, face and voice, and every link opens without signing in // explain the summary of the project

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the  tab by Saturday, 26 December at 11:59 pm India time.
The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:
- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)
Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

Design counts as much as the code. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:
- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long
What to send
1. Live link to the page. It must open for anyone, without signing in.
2. Code repository. A public GitHub link, with all your code pushed.
3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.
The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:
- What you built. Open the page and use it, the way a customer would.
- The decisions you made. What did you choose, and why? What did you decide against?
- How you steered the AI. What did you ask for, and where did you have to change its direction?
- What the AI got wrong. Show us a real example.
- How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.
The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.
What we look at
- Does it work? We’ll paste in tricky numbers.
- Is it well designed? Would a first-time visitor understand it and enjoy it?
- How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- Do you understand what you built? Can you explain it simply?
FileSure Take-Home Project: CIN Checker
Your task is to build a CIN & LLPIN Checker, a professional website that helps people verify and understand Indian company registration numbers.

Think of it as a small tool that could become a feature on FileSure's official website.
1. What are you building?
You are building a website where users can paste multiple company registration numbers, one per line.

For example:
L17110MH1973PLC019786
AAA-1234
U74999DL2020PTC123456
INVALID123
When the user clicks Check, your website should analyse every number and display its details.
2. What should the website show?
For every CIN or LLPIN, display:
Information	Meaning
Valid / Invalid	Whether the number follows the correct format
Company / LLP	Type of registered entity
Listed / Unlisted	Whether the company is listed
State	State of registration
Incorporation year	Year the company was incorporated
Company type	Public, Private, Government, OPC, etc.
Error	Exact reason if the number is invalid
For example, if someone enters an incorrectly formatted CIN, your website should explain what is wrong instead of simply showing "Invalid".
3. What technologies should you use?
Since this is a frontend-focused internship assignment, I'd recommend:
- React.js – Build the website.
- CSS – Professional styling and responsive design.
- JavaScript – CIN/LLPIN validation and data extraction.
- Vercel – Deploy the website for free.
- GitHub – Store your complete source code.
You don't need a backend or database for this assignment. The validation can happen directly in the browser.
4. What should the design look like?
Imagine a professional financial/legal SaaS dashboard.
12
I'd recommend:
- White or very light grey background.
- Navy blue or dark text.
- Clean typography.
- A large input area for multiple CINs.
- A prominent Check CIN button.
- Results displayed in a professional table.
- Green indicators for valid numbers and red for invalid ones.
- Responsive layout for mobile and desktop.
5. What exactly must you submit?
There are four deliverables.
Deliverable	What you submit
1. Live website	Public Vercel link
2. GitHub	Public repository containing all code
3. AI conversations	Share links + original Markdown exports in ai-chats folder
4. Video	5-minute screen recording with your face and voice
Important: AI conversations are compulsory. Don't delete or rewrite your conversations. Export the original chats using a browser extension.
6. What will FileSure evaluate?
They are evaluating more than whether you can write React code.
1. Functionality: Does your validator correctly handle tricky CINs and LLPINs?
2. Design: Does it look like a real professional product?
3. AI usage: Can you give good prompts and correct AI mistakes?
4. Understanding: Can you explain your code and decisions?
5. Testing: Have you checked empty inputs, invalid numbers and large lists?
7. Your final workflow
1. Research the CIN and LLPIN formats.
2. Build the React interface.
3. Implement the validation logic.
4. Test valid, invalid and tricky inputs.
5. Polish the design and mobile responsiveness.
6. Deploy on Vercel.
7. Push everything to public GitHub, including ai-chats.
8. Record your 5-minute demonstration video.
9. Submit all four deliverables.
Deadline: December 26, 2026, 11:59 PM IST.
My recommendation
Don't overcomplicate this project. It is a relatively small React application, but the quality of your validation, UI and testing will make the difference.

One particularly important detail: a CIN format being structurally valid does not prove that the company actually exists or is active. Your application should clearly distinguish format validation from official MCA verification.

We can build this step by step, starting with React, and keep the implementation understandable enough that you can confidently modify it during FileSure's live interview.
lets start making it
Let's build the CIN Checker from scratch using React, JavaScript and CSS.

We'll make it look like a real FileSure product, not a basic college assignment. We'll work step by step, and I'll explain the code so you can handle their live interview.
Step 1 — Set up the React project
We'll use Vite + React and plain CSS. No backend is needed.

Open VS Code terminal and run:
npm create vite@latest cin-checker -- --template react
cd cin-checker
npm install
npm run dev
Open the local URL shown in your terminal (usually http://localhost:5173).
Step 2 — Understand the validation logic
Before writing the code, let's understand what we're checking.

A CIN has exactly 21 characters:
CIN structure
U

Listing
72900

Industry
DL

State
2020

Year
PTC

Type
123456

ROC no.
Example: U72900DL2020PTC123456
Position	Meaning	Example
1	Listing status	L / U
2–6	Industry code	72900
7–8	State	DL
9–12	Incorporation year	2020
13–15	Company type	PTC
16–21	Registration number	123456
Source: Government CIN format reference.

LLPIN is a separate identifier. We'll validate it separately.
Step 3 — Create your project structure
Inside src, we'll eventually have:
src/
├── components/
│   ├── Header.jsx
│   ├── InputSection.jsx
│   └── ResultsTable.jsx
├── utils/
│   └── validator.js
├── App.jsx
├── App.css
└── index.css
We'll keep validation logic separate from UI logic. This makes the code easier to test and explain.

Your first task: Run the Vite commands from Step 1.

Tell me once your React starter page opens successfully. Then we'll build the actual FileSure interface, starting with the header and input section.
i done with file structure then
Perfect! Now we'll build the actual website.

We'll follow a professional FileSure-style design:
- White background with navy typography.
- Clean navigation bar.
- Large CIN/LLPIN input area.
- Blue Check button.
- Results table with status indicators.
First, let's build the main interface before adding validation logic.
Step 4 — Create App.jsx
Open src/App.jsx, remove the existing code and paste:

import { useState } from "react";
import "./App.css";

function App() {
  const [identifiers, setIdentifiers] = useState("");
  const [message, setMessage] = useState("");

  const handleCheck = () => {
    const entries = identifiers
      .split("\n")
      .map(item => item.trim())
      .filter(item => item.length > 0);

    setMessage(`${entries.length} identifiers received. Ready for validation.`);
  };

  const loadSample = () => {
    setIdentifiers(
      "L17110MH1973PLC019786\nU72900DL2020PTC123456\nAAA-1234\nINVALID123"
    );
    setMessage("");
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <span className="brand-icon">F</span>
          <span>filesure</span>
        </div>

        <nav>
          <a href="#checker">CIN Checker</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-tag">Company Intelligence</div>
      </header>

      <main className="main-content" id="checker">
        <div className="breadcrumb">
          Home <span>/</span> Tools <span>/</span> CIN Checker
        </div>

        <section className="hero">
          <div className="eyebrow">
            <span className="live-dot"></span>
            COMPANY VERIFICATION TOOL
          </div>

          <h1>
            Understand any
            <br />
            <span>Indian company ID.</span>
          </h1>

          <p className="hero-description">
            Decode CINs and LLPINs instantly. Check registration
            details, company type, listing status and more — all
            in one place.
          </p>
        </section>

        <section className="checker-card">
          <div className="card-heading">
            <div>
              <h2>Enter identification numbers</h2>
              <p>Paste one or multiple CINs or LLPINs below.</p>
            </div>
            <span className="format-tag">CIN / LLPIN</span>
          </div>

          <label htmlFor="identifiers">
            IDENTIFICATION NUMBERS
          </label>

          <textarea
            id="identifiers"
            value={identifiers}
            onChange={(e) => {
              setIdentifiers(e.target.value);
              setMessage("");
            }}
            placeholder={"L17110MH1973PLC019786\nAAA-1234\nEnter one number per line..."}
          />

          <div className="input-footer">
            <span>One identifier per line</span>
            <button className="sample-button" onClick={loadSample}>
              Try sample input ↗
            </button>
          </div>

          <button
            className="check-button"
            onClick={handleCheck}
            disabled={!identifiers.trim()}
          >
            Check identifiers <span>→</span>
          </button>

          {message && <p className="message">{message}</p>}
        </section>

        <section className="features">
          <div className="feature">
            <span className="feature-icon">✓</span>
            <div>
              <h3>Format validation</h3>
              <p>Identify valid and invalid numbers.</p>
            </div>
          </div>

          <div className="feature">
            <span className="feature-icon">⌘</span>
            <div>
              <h3>Detailed breakdown</h3>
              <p>Understand every part of a company ID.</p>
            </div>
          </div>

          <div className="feature">
            <span className="feature-icon">↗</span>
            <div>
              <h3>Bulk checking</h3>
              <p>Process multiple identifiers together.</p>
            </div>
          </div>
        </section>

        <footer id="about">
          <span>© 2026 FileSure</span>
          <span>Built for smarter company research.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;

Step 5 — Create App.css
Replace everything inside src/App.css with:

.app {
  min-height: 100vh;
  background: #f7f9fc;
}

.navbar {
  height: 76px;
  padding: 0 8%;
  background: #ffffff;
  border-bottom: 1px solid #e9edf3;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #152c4e;
  font-size: 23px;
  font-weight: 750;
  letter-spacing: -1px;
}

.brand-icon {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: #1756bd;
  color: white;
  display: grid;
  place-items: center;
  font-size: 20px;
}

.navbar nav {
  display: flex;
  gap: 32px;
}

.navbar nav a {
  text-decoration: none;
  color: #526078;
  font-size: 14px;
  font-weight: 500;
}

.nav-tag {
  background: #edf3ff;
  color: #2459ad;
  padding: 9px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.main-content {
  max-width: 1050px;
  margin: auto;
  padding: 38px 24px 0;
}

.breadcrumb {
  font-size: 13px;
  color: #8994a7;
}

.breadcrumb span {
  margin: 0 9px;
  color: #b7c0cd;
}

.hero {
  text-align: center;
  padding: 65px 0 40px;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #2862bb;
  background: #eaf1ff;
  border-radius: 30px;
  padding: 9px 15px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}

.live-dot {
  height: 7px;
  width: 7px;
  border-radius: 50%;
  background: #2b9d73;
}

.hero h1 {
  margin: 24px 0 15px;
  font-size: clamp(36px, 5vw, 54px);
  line-height: 1.13;
  letter-spacing: -2px;
  color: #172d4d;
  font-weight: 750;
}

.hero h1 span {
  color: #2864c5;
}

.hero-description {
  max-width: 560px;
  margin: auto;
  color: #718096;
  font-size: 15px;
  line-height: 1.8;
}

.checker-card {
  background: #ffffff;
  border: 1px solid #e7ebf2;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 8px 35px rgba(25, 45, 75, 0.045);
}

.card-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
}

.card-heading h2 {
  color: #1b2f4d;
  font-size: 19px;
  margin: 0 0 7px;
}

.card-heading p {
  color: #8490a3;
  font-size: 13px;
  margin: 0;
}

.format-tag {
  background: #f0f4fa;
  color: #536783;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
}

.checker-card label {
  display: block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.8px;
  color: #52627a;
  margin-bottom: 11px;
}

.checker-card textarea {
  width: 100%;
  min-height: 175px;
  resize: vertical;
  border: 1px solid #dce3ed;
  border-radius: 9px;
  padding: 17px;
  font-family: monospace;
  font-size: 14px;
  line-height: 1.8;
  color: #263b58;
  background: #fcfdff;
  outline: none;
  transition: border 0.2s, box-shadow 0.2s;
}

.checker-card textarea:focus {
  border-color: #3672d0;
  box-shadow: 0 0 0 3px rgba(54, 114, 208, 0.1);
}

.checker-card textarea::placeholder {
  color: #aab4c2;
}

.input-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 10px 0 22px;
  color: #99a3b2;
  font-size: 12px;
}

.sample-button {
  border: none;
  background: none;
  color: #2864c5;
  font-weight: 600;
  cursor: pointer;
}

.check-button {
  width: 100%;
  background: #205cbb;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  height: 49px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.check-button:hover:not(:disabled) {
  background: #174b9e;
}

.check-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.check-button span {
  margin-left: 8px;
}

.message {
  color: #2864c5;
  font-size: 13px;
  margin: 14px 0 0;
}

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin: 38px 0 65px;
}

.feature {
  display: flex;
  gap: 13px;
  align-items: flex-start;
}

.feature-icon {
  background: #eaf1ff;
  color: #2864c5;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 9px;
  font-weight: 700;
}

.feature h3 {
  margin: 2px 0 6px;
  color: #263b58;
  font-size: 13px;
}

.feature p {
  margin: 0;
  color: #8b96a7;
  font-size: 12px;
  line-height: 1.6;
}

footer {
  border-top: 1px solid #e5eaf1;
  padding: 23px 0;
  display: flex;
  justify-content: space-between;
  color: #98a2b1;
  font-size: 12px;
}

@media (max-width: 650px) {
  .navbar {
    padding: 0 18px;
    height: 65px;
  }

  .navbar nav {
    display: none;
  }

  .nav-tag {
    font-size: 10px;
    padding: 8px;
  }

  .main-content {
    padding: 25px 16px 0;
  }

  .hero {
    padding: 50px 0 32px;
  }

  .hero h1 {
    letter-spacing: -1.3px;
  }

  .hero-description {
    font-size: 14px;
  }

  .checker-card {
    padding: 20px 16px;
  }

  .card-heading h2 {
    font-size: 16px;
  }

  .features {
    grid-template-columns: 1fr;
    gap: 23px;
    margin: 32px 0 45px;
  }

  footer {
    gap: 12px;
    font-size: 10px;
  }
}

Step 6 — Update index.css

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: #f7f9fc;
  color: #172d4d;
}

button,
textarea {
  font: inherit;
}

Step 7 — Run and check your website
If your development server is not running:
npm run dev
Your page should now have:
- A professional FileSure-style navbar.
- A large headline and description.
- A CIN/LLPIN input section.
- A working sample input button.
- A responsive layout.
- A Check button that currently counts submitted identifiers (actual validation comes next).
Frontend foundation
Before we continue: Open the website and send me a screenshot.

Next, we'll build the most important part: the actual CIN and LLPIN validation engine, including exact error messages, state extraction, incorporation year, listing status and company type. We'll research and verify the format rules rather than blindly trusting AI-generated regex.
send all 4 componenets
Sure! Here are all 4 files/components for your CIN Checker frontend:
1. App.jsx
2. App.css
3. index.css
4. main.jsx
The fourth file is important because it mounts your React application.
1. src/App.jsx
Use the complete App.jsx code I sent in the previous message.
2. src/App.css
Use the complete App.css code I sent in the previous message.
3. src/index.css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: #f7f9fc;
  color: #172d4d;
}

button,
textarea {
  font: inherit;
}
4. src/main.jsx
Replace its contents with:
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
This is the React entry point that renders your App component. React+1


Your folder structure should now be:
src/
├── components/
├── utils/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
Run npm run dev and check the page.

Next we'll implement the actual validation engine.
no the inputersection header and all
Ohh, you mean all the separate components inside the components folder! Got it.

We'll separate the UI properly instead of keeping everything inside App.jsx.

Your structure will be:
src/
├── components/
│   ├── Header.jsx
│   ├── InputSection.jsx
│   ├── ResultsTable.jsx
│   └── Features.jsx
├── utils/
│   └── validator.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
1. components/Header.jsx

function Header() {
  return (
    <header className="navbar">
      <div className="brand">
        <span className="brand-icon">F</span>
        <span>filesure</span>
      </div>

      <nav>
        <a href="#checker">CIN Checker</a>
        <a href="#about">About</a>
      </nav>

      <div className="nav-tag">Company Intelligence</div>
    </header>
  );
}

export default Header;

2. components/InputSection.jsx

function InputSection({ identifiers, setIdentifiers, handleCheck, loadSample }) {
  return (
    <section className="checker-card">
      <div className="card-heading">
        <div>
          <h2>Enter identification numbers</h2>
          <p>Paste one or multiple CINs or LLPINs below.</p>
        </div>
        <span className="format-tag">CIN / LLPIN</span>
      </div>

      <label htmlFor="identifiers">
        IDENTIFICATION NUMBERS
      </label>

      <textarea
        id="identifiers"
        value={identifiers}
        onChange={(e) => setIdentifiers(e.target.value)}
        placeholder={"L17110MH1973PLC019786\nAAA-1234\nEnter one number per line..."}
      />

      <div className="input-footer">
        <span>One identifier per line</span>
        <button className="sample-button" onClick={loadSample}>
          Try sample input ↗
        </button>
      </div>

      <button
        className="check-button"
        onClick={handleCheck}
        disabled={!identifiers.trim()}
      >
        Check identifiers <span>→</span>
      </button>
    </section>
  );
}

export default InputSection;

3. components/ResultsTable.jsx
We'll use this component to display the validation results.

function ResultsTable({ results }) {
  if (!results || results.length === 0) return null;

  return (
    <section className="results-section">
      <div className="results-heading">
        <div>
          <h2>Verification results</h2>
          <p>Breakdown of your submitted identifiers.</p>
        </div>
        <span>{results.length} Results</span>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>IDENTIFIER</th>
              <th>STATUS</th>
              <th>ENTITY</th>
              <th>LISTING</th>
              <th>STATE</th>
              <th>YEAR</th>
              <th>COMPANY TYPE</th>
              <th>ERROR</th>
            </tr>
          </thead>

          <tbody>
            {results.map((result, index) => (
              <tr key={index}>
                <td>{result.identifier}</td>
                <td>
                  <span className={`status ${result.valid ? "valid" : "invalid"}`}>
                    {result.valid ? "Valid" : "Invalid"}
                  </span>
                </td>
                <td>{result.entity || "—"}</td>
                <td>{result.listing || "—"}</td>
                <td>{result.state || "—"}</td>
                <td>{result.year || "—"}</td>
                <td>{result.companyType || "—"}</td>
                <td>{result.error || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ResultsTable;

4. components/Features.jsx

function Features() {
  return (
    <section className="features">
      <div className="feature">
        <span className="feature-icon">✓</span>
        <div>
          <h3>Format validation</h3>
          <p>Identify valid and invalid numbers.</p>
        </div>
      </div>

      <div className="feature">
        <span className="feature-icon">⌘</span>
        <div>
          <h3>Detailed breakdown</h3>
          <p>Understand every part of a company ID.</p>
        </div>
      </div>

      <div className="feature">
        <span className="feature-icon">↗</span>
        <div>
          <h3>Bulk checking</h3>
          <p>Process multiple identifiers together.</p>
        </div>
      </div>
    </section>
  );
}

export default Features;

5. Update App.jsx
Now your main component will connect all four components.

import { useState } from "react";
import Header from "./components/Header";
import InputSection from "./components/InputSection";
import ResultsTable from "./components/ResultsTable";
import Features from "./components/Features";
import "./App.css";

function App() {
  const [identifiers, setIdentifiers] = useState("");
  const [results, setResults] = useState([]);

  const handleCheck = () => {
    const entries = identifiers
      .split("\n")
      .map(item => item.trim())
      .filter(item => item.length > 0);

    setResults(
      entries.map(identifier => ({
        identifier,
        valid: false,
        entity: "",
        listing: "",
        state: "",
        year: "",
        companyType: "",
        error: "Validation engine not connected yet"
      }))
    );
  };

  const loadSample = () => {
    setIdentifiers(
      "L17110MH1973PLC019786\nU72900DL2020PTC123456\nAAA-1234\nINVALID123"
    );
    setResults([]);
  };

  return (
    <div className="app">
      <Header />

      <main className="main-content" id="checker">
        <div className="breadcrumb">
          Home <span>/</span> Tools <span>/</span> CIN Checker
        </div>

        <section className="hero">
          <div className="eyebrow">
            <span className="live-dot"></span>
            COMPANY VERIFICATION TOOL
          </div>

          <h1>
            Understand any
            <br />
            <span>Indian company ID.</span>
          </h1>

          <p className="hero-description">
            Decode CINs and LLPINs instantly. Check registration
            details, company type, listing status and more — all
            in one place.
          </p>
        </section>

        <InputSection
          identifiers={identifiers}
          setIdentifiers={(value) => {
            setIdentifiers(value);
            setResults([]);
          }}
          handleCheck={handleCheck}
          loadSample={loadSample}
        />

        <ResultsTable results={results} />

        <Features />

        <footer id="about">
          <span>© 2026 FileSure</span>
          <span>Built for smarter company research.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;

One small CSS addition: Add this to the bottom of App.css for the results table.

.results-section {
  margin-top: 28px;
  background: white;
  border: 1px solid #e7ebf2;
  border-radius: 15px;
  padding: 24px;
  overflow: hidden;
}

.results-heading {
  display: flex;
  justify-content: space-between;
  margin-bottom: 22px;
}

.results-heading h2 {
  font-size: 19px;
  color: #1b2f4d;
}

.results-heading p {
  font-size: 13px;
  color: #8490a3;
  margin-top: 6px;
}

.results-heading > span {
  font-size: 12px;
  color: #2864c5;
}

.table-wrapper {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  white-space: nowrap;
  font-size: 12px;
}

th, td {
  padding: 15px 12px;
  text-align: left;
  border-bottom: 1px solid #edf0f5;
}

th {
  color: #8290a4;
  font-size: 10px;
  letter-spacing: 0.5px;
}

td {
  color: #40516b;
}

.status {
  padding: 5px 9px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
}

.status.valid {
  background: #e4f6ed;
  color: #168454;
}

.status.invalid {
  background: #fdeaea;
  color: #d34545;
}

Important: The results component is currently just the display layer. The actual validation engine is our next step; we shouldn't mark identifiers valid until the CIN/LLPIN rules have been implemented and tested.

Once these files are in place, tell me. We'll build utils/validator.js next.
Uncaught SyntaxError: The requested module '/src/utils/Validator.js' does not provide an export named 'validateIdentifier'
This error means your code is importing validateIdentifier from Validator.js, but that file doesn't export a function with that name.

Let's fix it.
1. Open src/utils/Validator.js
Add:

export function validateIdentifier(identifier) {
  return {
    identifier,
    valid: false,
    entity: "",
    listing: "",
    state: "",
    year: "",
    companyType: "",
    error: "Validation logic is not implemented yet"
  };
}

2. Check your import
Wherever you're importing the function, use:
import { validateIdentifier } from "./utils/Validator";
Adjust the relative path if you're importing from another folder.
3. Check capitalization
Your filename is Validator.js, so use exactly that capitalization everywhere.
Expected fix
Save both files and let Vite reload.

Next: We'll replace this temporary function with the real CIN and LLPIN validation logic.
how to test this send inputs
Paste these inputs into your CIN Checker (one per line) and click Check identifiers.
Test dataset
L17110MH1973PLC019786
U72900DL2020PTC123456
L65990MH1994PLC080618
AAA-1234
AAB-5678
INVALID123
L17110MH1973PLC01978
U72900XX2020PTC123456
123456789012345678901
What these test
Input	Test case
L17110MH1973PLC019786	CIN format
U72900DL2020PTC123456	Unlisted company
L65990MH1994PLC080618	Listed company
AAA-1234	LLPIN format
AAB-5678	LLPIN format
INVALID123	Invalid characters/length
L17110MH1973PLC01978	Short CIN
U72900XX2020PTC123456	Invalid state code
123456789012345678901	Invalid CIN structure
Also test these manually
1. Leave the input empty and click Check.
2. Enter only spaces.
3. Paste 50 identifiers together.
4. Enter the same CIN twice.
5. Mix valid and invalid entries.
Important: These are format-testing examples, not verified MCA company records. Your current temporary validator will mark everything invalid until we implement the actual logic.

Send me a screenshot of your results after testing.
it is going blank when click check
This is likely happening because your handleCheck function or validateIdentifier import isn't connected correctly.

Let's fix it.
1. Open App.jsx
Replace your existing handleCheck function with:
const handleCheck = () => {
  const entries = identifiers
    .split("\n")
    .map(item => item.trim())
    .filter(item => item.length > 0);

  const checkedResults = entries.map(identifier =>
    validateIdentifier(identifier)
  );

  setResults(checkedResults);
};
2. Check your import at the top
import { validateIdentifier } from "./utils/Validator";
3. Check ResultsTable.jsx
Make sure you have:
function ResultsTable({ results }) {
  if (!results || results.length === 0) return null;

  return (
    <section className="results-section">
      <h2>Verification Results</h2>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Identifier</th>
              <th>Status</th>
              <th>Entity</th>
              <th>Listing</th>
              <th>State</th>
              <th>Year</th>
              <th>Company Type</th>
              <th>Error</th>
            </tr>
          </thead>

          <tbody>
            {results.map((result, index) => (
              <tr key={index}>
                <td>{result.identifier}</td>
                <td>{result.valid ? "Valid" : "Invalid"}</td>
                <td>{result.entity || "—"}</td>
                <td>{result.listing || "—"}</td>
                <td>{result.state || "—"}</td>
                <td>{result.year || "—"}</td>
                <td>{result.companyType || "—"}</td>
                <td>{result.error || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ResultsTable;
4. Check the browser console
Press F12 → Console and check whether there is a red error.

One thing: When you click Check, does the entire website go blank, or does only the results section remain blank?

That will help me identify the exact issue without changing unnecessary code.
ResultTables my file name is this
Ahh, that's fine! Your filename is ResultTables.jsx (plural).

In App.jsx, change the import to:
import ResultsTable from "./components/ResultTables";
Make sure the export at the bottom of ResultTables.jsx is:
export default ResultsTable;
Remember: The import filename must match your actual filename exactly, including capitalization and pluralization.

Save and try clicking Check again.
send correct app .jsx
Replace your entire src/App.jsx with this corrected version. I've used your actual filename ResultTables.jsx and connected the validation function.

import { useState } from "react";
import Header from "./components/Header";
import InputSection from "./components/InputSection";
import ResultsTable from "./components/ResultTables";
import Features from "./components/Features";
import { validateIdentifier } from "./utils/Validator";
import "./App.css";

function App() {
  const [identifiers, setIdentifiers] = useState("");
  const [results, setResults] = useState([]);

  const handleCheck = () => {
    const entries = identifiers
      .split("\n")
      .map(item => item.trim())
      .filter(item => item.length > 0);

    if (entries.length === 0) {
      setResults([]);
      return;
    }

    const checkedResults = entries.map(identifier =>
      validateIdentifier(identifier)
    );

    setResults(checkedResults);
  };

  const loadSample = () => {
    setIdentifiers(
      "L17110MH1973PLC019786\nU72900DL2020PTC123456\nAAA-1234\nINVALID123"
    );
    setResults([]);
  };

  const handleInputChange = (value) => {
    setIdentifiers(value);
    setResults([]);
  };

  return (
    <div className="app">
      <Header />

      <main className="main-content" id="checker">
        <div className="breadcrumb">
          Home <span>/</span> Tools <span>/</span> CIN Checker
        </div>

        <section className="hero">
          <div className="eyebrow">
            <span className="live-dot"></span>
            COMPANY VERIFICATION TOOL
          </div>

          <h1>
            Understand any
            <br />
            <span>Indian company ID.</span>
          </h1>

          <p className="hero-description">
            Decode CINs and LLPINs instantly. Check registration
            details, company type, listing status and more — all
            in one place.
          </p>
        </section>

        <InputSection
          identifiers={identifiers}
          setIdentifiers={handleInputChange}
          handleCheck={handleCheck}
          loadSample={loadSample}
        />

        <ResultsTable results={results} />

        <Features />

        <footer id="about">
          <span>© 2026 FileSure</span>
          <span>Built for smarter company research.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;

Check your file structure
src/
├── components/
│   ├── Header.jsx
│   ├── InputSection.jsx
│   ├── ResultTables.jsx
│   └── Features.jsx
├── utils/
│   └── Validator.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
Important: Your Validator.js must export a named function called validateIdentifier.

Now save everything and test again. If it still goes blank, send me the red error from your browser's F12 Console.
remove feature
Sure! Remove the Features component completely.

Replace your App.jsx with this updated version:

import { useState } from "react";
import Header from "./components/Header";
import InputSection from "./components/InputSection";
import ResultsTable from "./components/ResultTables";
import { validateIdentifier } from "./utils/Validator";
import "./App.css";

function App() {
  const [identifiers, setIdentifiers] = useState("");
  const [results, setResults] = useState([]);

  const handleCheck = () => {
    const entries = identifiers
      .split("\n")
      .map(item => item.trim())
      .filter(item => item.length > 0);

    if (entries.length === 0) {
      setResults([]);
      return;
    }

    const checkedResults = entries.map(identifier =>
      validateIdentifier(identifier)
    );

    setResults(checkedResults);
  };

  const loadSample = () => {
    setIdentifiers(
      "L17110MH1973PLC019786\nU72900DL2020PTC123456\nAAA-1234\nINVALID123"
    );
    setResults([]);
  };

  const handleInputChange = (value) => {
    setIdentifiers(value);
    setResults([]);
  };

  return (
    <div className="app">
      <Header />

      <main className="main-content" id="checker">
        <div className="breadcrumb">
          Home <span>/</span> Tools <span>/</span> CIN Checker
        </div>

        <section className="hero">
          <div className="eyebrow">
            <span className="live-dot"></span>
            COMPANY VERIFICATION TOOL
          </div>

          <h1>
            Understand any
            <br />
            <span>Indian company ID.</span>
          </h1>

          <p className="hero-description">
            Decode CINs and LLPINs instantly. Check registration
            details, company type, listing status and more — all
            in one place.
          </p>
        </section>

        <InputSection
          identifiers={identifiers}
          setIdentifiers={handleInputChange}
          handleCheck={handleCheck}
          loadSample={loadSample}
        />

        <ResultsTable results={results} />

        <footer id="about">
          <span>© 2026 FileSure</span>
          <span>Built for smarter company research.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;

You can also delete Features.jsx from your components folder since it is no longer used.
and it is still not working
Okay, let's stop changing random files. We need to identify exactly why the page goes blank.

The most likely issue is a mismatch between Validator.js, its export, and the way App.jsx calls it.

Let's isolate the problem first.
Step 1: Check the browser error
1. Open your CIN Checker.
2. Press F12.
3. Open the Console tab.
4. Click Check identifiers.
5. Copy the red error message.
Step 2: Send me these 3 files
- Validator.js
- InputSection.jsx
- ResultTables.jsx
I'll check how the components are connected and give you corrected code while keeping your existing design and structure.

Don't change anything else yet. Let's fix the actual root cause rather than guessing.
export function validateIdentifier(identifier) {
  return {
    identifier,
    valid: false,
    entity: "",
    listing: "",
    state: "",
    year: "",
    companyType: "",
    error: "Validation logic is not implemented yet"
  };
}

import { useState } from "react";
import { Search, RotateCcw } from "lucide-react";

function InputSection({ onValidate }) {
  const [input, setInput] = useState("");

  const handleSubmit = () => {
    onValidate(input);
  };

  const handleClear = () => {
    setInput("");
    onValidate("");
  };

  const count = input
    .split("\n")
    .filter((item) => item.trim()).length;

  return (
    <section className="input-section">
      <div className="section-heading">
        <div>
          <h2>Verify company identifiers</h2>
          <p>Validate CINs and LLPINs in seconds.</p>
        </div>
        <span className="input-label">BULK VALIDATION</span>
      </div>

      <div className="input-card">
        <label htmlFor="identifier-input">
          Enter CIN / LLPIN numbers
        </label>

        <textarea
          id="identifier-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={"L17110MH1973PLC019786\nAAA-1234\nEnter one identifier per line..."}
          rows={6}
        />

        <div className="input-footer">
          <span>{count} identifier{count !== 1 ? "s" : ""} entered</span>

          <div className="input-actions">
            <button className="clear-button" onClick={handleClear}>
              <RotateCcw size={15} />
              Clear
            </button>

            <button
              className="validate-button"
              onClick={handleSubmit}
              disabled={!input.trim()}
            >
              <Search size={16} />
              Validate identifiers
            </button>
          </div>
        </div>
      </div>

      <p className="input-hint">
        Supports CIN (21 characters) and LLPIN (AAA-1234) formats.
      </p>
    </section>
  );
}

export default InputSection;
function ResultTables({ results }) {
  if (!results || results.length === 0) return null;

  return (
    <section className="results-section">
      <h2>Verification Results</h2>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Identifier</th>
              <th>Status</th>
              <th>Entity</th>
              <th>Listing</th>
              <th>State</th>
              <th>Year</th>
              <th>Company Type</th>
              <th>Error</th>
            </tr>
          </thead>

          <tbody>
            {results.map((result, index) => (
              <tr key={index}>
                <td>{result.identifier}</td>
                <td>{result.valid ? "Valid" : "Invalid"}</td>
                <td>{result.entity || "—"}</td>
                <td>{result.listing || "—"}</td>
                <td>{result.state || "—"}</td>
                <td>{result.year || "—"}</td>
                <td>{result.companyType || "—"}</td>
                <td>{result.error || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ResultTables; 
import { Files, CheckCircle2, XCircle } from "lucide-react";

function SummaryCards({ results }) {
  const total = results.length;
  const valid = results.filter((item) => item.valid).length;
  const invalid = total - valid;

  const cards = [
    {
      title: "Total identifiers",
      value: total,
      icon: Files,
      className: "summary-blue"
    },
    {
      title: "Valid identifiers",
      value: valid,
      icon: CheckCircle2,
      className: "summary-green"
    },
    {
      title: "Invalid identifiers",
      value: invalid,
      icon: XCircle,
      className: "summary-red"
    }
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div className="summary-card" key={card.title}>
            <div className={summary-icon ${card.className}}>
              <Icon size={20} />
            </div>

            <div>
              <p>{card.title}</p>
              <h3>{card.value}</h3>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default SummaryCards;
I found the problem! Your components are using different prop names.

Your InputSection.jsx expects onValidate, but our previous App.jsx was passing handleCheck, identifiers, and setIdentifiers.

Also, your input is managed inside InputSection, not inside App. That's why the connection is breaking.

Let's fix this properly.
1. Replace App.jsx

import { useState } from "react";
import Header from "./components/Header";
import InputSection from "./components/InputSection";
import ResultTables from "./components/ResultTables";
import SummaryCards from "./components/SummaryCards";
import { validateIdentifier } from "./utils/Validator";
import "./App.css";

function App() {
  const [results, setResults] = useState([]);

  const handleValidate = (input) => {
    const entries = input
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    const checkedResults = entries.map((identifier) =>
      validateIdentifier(identifier)
    );

    setResults(checkedResults);
  };

  return (
    <div className="app">
      <Header />

      <main className="main-content" id="checker">
        <div className="breadcrumb">
          Home <span>/</span> Tools <span>/</span> CIN Checker
        </div>

        <section className="hero">
          <div className="eyebrow">
            <span className="live-dot"></span>
            COMPANY VERIFICATION TOOL
          </div>

          <h1>
            Understand any
            <br />
            <span>Indian company ID.</span>
          </h1>

          <p className="hero-description">
            Decode CINs and LLPINs instantly. Check registration
            details, company type, listing status and more — all
            in one place.
          </p>
        </section>

        <InputSection onValidate={handleValidate} />

        {results.length > 0 && (
          <>
            <SummaryCards results={results} />
            <ResultTables results={results} />
          </>
        )}

        <footer id="about">
          <span>© 2026 FileSure</span>
          <span>Built for smarter company research.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;

2. Your InputSection.jsx
Your current code is already correct. Keep it as it is.
3. Your ResultTables.jsx
Your current code is also correct. Keep it as it is.
4. Create SummaryCards.jsx
Since your project already has a SummaryCards component, save that code in:

src/components/SummaryCards.jsx

Keep the code you shared unchanged.
5. Your Validator.js
Keep your current code for now:
export function validateIdentifier(identifier) {
  return {
    identifier,
    valid: false,
    entity: "",
    listing: "",
    state: "",
    year: "",
    companyType: "",
    error: "Validation logic is not implemented yet"
  };
}
Expected folder structure
src/
├── components/
│   ├── Header.jsx
│   ├── InputSection.jsx
│   ├── ResultTables.jsx
│   └── SummaryCards.jsx
├── utils/
│   └── Validator.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
Component connections fixed
Test now: Paste these:
L17110MH1973PLC019786
AAA-1234
INVALID123
You should see the summary cards and results table instead of a blank page.

Note: All three will currently show invalid because your validator is still a placeholder. We'll implement real validation next.

lucide-react.js?v=21513eaf:306 Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons: 1. You might have mismatching versions of React and the renderer (such as React DOM) 2. You might be breaking the Rules of Hooks 3. You might have more than one copy of React in the same app See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.
lucide-react.js?v=21513eaf:727 Uncaught TypeError: Cannot read properties of null (reading 'useContext')
react-dom_client.js?v=21513eaf:5449 An error occurred in the <ForwardRef> component.  Consider adding an error boundary to your tree to customize error handling behavior. Visit https://react.dev/link/error-boundaries to learn more about error boundaries.
Press ctrl i to turn on code suggestions Press ctrl x to disable code suggestions
Okay, now we have a different error. This one is related to React hooks inside lucide-react, not your CIN validation logic.

The most likely causes are mismatched React packages or multiple React installations.

Let's diagnose it.
Step 1. Check your React versions
Run this in your terminal:
npm ls react react-dom lucide-react
Send me the complete output.
Step 2. Check your package.json
Open package.json and send me the contents.
Step 3. Don't change anything yet
Don't reinstall packages or delete node_modules yet. I want to check whether:
- React and React DOM versions match.
- Multiple React versions are installed.
- Lucide React has a dependency issue.
Send me the terminal output and package.json. I'll give you the exact fix without disturbing your project.
{
  "name": "cin-checker",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "lucide-react": "^1.96.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "latest",
    "vite": "latest"
  }
}
Your package.json looks fine at first glance. React and React DOM are both on version 19, so there isn't an obvious version mismatch.

Now run this in your project terminal:
npm ls react react-dom lucide-react
Send me the complete output. I want to check whether you have duplicate React installations or an invalid dependency tree before changing anything.
Do you like this personality?