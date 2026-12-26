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
