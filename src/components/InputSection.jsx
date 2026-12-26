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
          maxLength={10000}
        />

        <div className="input-footer">
          <span>
            {count} identifier{count !== 1 ? "s" : ""} entered
            {" · "}
            {input.length}/10000 characters
          </span>

          <div className="input-actions">
            <button
              className="clear-button"
              onClick={handleClear}
              type="button"
            >
              <RotateCcw size={15} />
              Clear
            </button>

            <button
              className="validate-button"
              onClick={handleSubmit}
              disabled={!input.trim()}
              type="button"
            >
              <Search size={16} />
              Validate identifiers
            </button>
          </div>
        </div>
      </div>

      <p className="input-hint">
        Supports CIN (21 characters) and LLPIN (AAA-1234) formats.
        Maximum 10,000 characters per submission.
      </p>
    </section>
  );
}

export default InputSection;
