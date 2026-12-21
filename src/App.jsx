import { useState } from "react";
import "./App.css";

function App() {
  const [request, setRequest] = useState("");
  const [result, setResult] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  
function analyseRequest() {
  if (!request.trim()) {
    alert("Please enter a project request first.");
    return;
  }

  const text = request.toLowerCase();

  const confirmed = [];
  const unclear = [];
  const missing = [];

  // Confirmed requirements with original evidence
  if (text.includes("e-commerce") || text.includes("ecommerce")) {
    confirmed.push(
      'E-commerce website required — Evidence: "' +
      request.match(/e-commerce|ecommerce/i)[0] + '"'
    );
  } else if (text.includes("website")) {
    confirmed.push(
      'Website required — Evidence: "' +
      request.match(/website/i)[0] + '"'
    );
  }

  if (text.includes("mobile")) {
    confirmed.push('Mobile support requested — Evidence: "mobile"');
  }

  // Detect vague wording
  const vagueWords = [
    "modern", "simple", "quickly", "asap",
    "professional", "easy", "essential", "soon"
  ];

  vagueWords.forEach((word) => {
    if (text.includes(word)) {
      unclear.push(
        `"${word}" is vague and needs clarification.`
      );
    }
  });

  if (text.includes("asap") || text.includes("quickly") || text.includes("soon")) {
    missing.push("What is the exact delivery date?");
  }

  if (text.includes("essential")) {
    missing.push("Which specific features are essential?");
  }

  if (!text.includes("budget")) {
    missing.push("What is the project budget?");
  }

  if (!text.includes("page")) {
    missing.push("How many pages or screens are required?");
  }

  if (!text.includes("content")) {
    missing.push("Who will provide the content and images?");
  }

  if (
    (text.includes("e-commerce") || text.includes("ecommerce")) &&
    !text.includes("payment")
  ) {
    missing.push("Which payment methods should the website support?");
  }

  if (confirmed.length === 0) {
    unclear.push("The exact type of project needs clarification.");
  }

  setResult({
    original: request,
    confirmed,
    unclear,
    missing,
    checklist: confirmed.map((item) => item.split(" — Evidence:")[0]),
    questions: missing
  });
}


  function copyBrief() {
    const content = `
BRIEFREADY - PROJECT BRIEF

ORIGINAL REQUEST:
${result.original}

CONFIRMED REQUIREMENTS:
${result.confirmed.join("\n")}

UNCLEAR REQUIREMENTS:
${result.unclear.join("\n")}

MISSING DECISIONS:
${result.missing.join("\n")}

DELIVERABLES CHECKLIST:
${result.checklist.map((item) => "[ ] " + item).join("\n")}

CLIENT QUESTIONS:
${result.questions.join("\n")}
    `;

    navigator.clipboard.writeText(content)
      .then(() => alert("Brief copied successfully!"))
      .catch(() => alert("Copy failed. Please copy the text manually."));
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">Brief<span>Ready.</span></div>
        <div className="nav-label">Clarity before commitment.</div>
      </header>

      <main className="container">
        <section className="hero">
          <span className="eyebrow">SMART PROJECT REQUIREMENTS ANALYSIS</span>
          <h1>
  <span className="first-line">Turn vague requests into</span>{" "}
  <span>clear project briefs.</span>
</h1>
          <p>
            Understand what your client actually wants.
            Identify missing details before your project begins.
          </p>
        </section>

        <section className="input-card">
          <label htmlFor="request">Paste your client's project request</label>
          <textarea
            id="request"
            placeholder="Example: I need a modern e-commerce website with all essential features. Please complete it ASAP..."
            value={request}
            onChange={(event) => setRequest(event.target.value)}
          />

          <div className="input-footer">
            <span>{request.length} characters</span>
            <button onClick={analyseRequest}>Analyse Request →</button>
          </div>
        </section>

        {result && (
          <section className="results">
            <div className="results-heading">
              <div>
                <span className="eyebrow">ANALYSIS COMPLETE</span>
                <h2>Your project review</h2>
              </div>
              <div className="action-buttons">
  <button
    className="edit-button"
    onClick={() => setIsEditing(!isEditing)}
  >
    {isEditing ? "Close Editor" : "Edit Brief"}
  </button>

  <button className="copy-button" onClick={copyBrief}>
    Copy Brief
  </button>
</div>
            </div>
{isEditing && (
  <div className="editor-card">
    <h3>Edit your project brief</h3>
    <p>Make corrections to your analysis before copying it.</p>

    <label>Confirmed requirements</label>
    <textarea
      value={result.confirmed.join("\n")}
      onChange={(e) =>
        setResult({
          ...result,
          confirmed: e.target.value.split("\n").filter(item => item.trim())
        })
      }
    />

    <label>Unclear requirements</label>
    <textarea
      value={result.unclear.join("\n")}
      onChange={(e) =>
        setResult({
          ...result,
          unclear: e.target.value.split("\n").filter(item => item.trim())
        })
      }
    />

    <label>Missing decisions</label>
    <textarea
      value={result.missing.join("\n")}
      onChange={(e) =>
        setResult({
          ...result,
          missing: e.target.value.split("\n").filter(item => item.trim())
        })
      }
    />

    <label>Client questions</label>
    <textarea
      value={result.questions.join("\n")}
      onChange={(e) =>
        setResult({
          ...result,
          questions: e.target.value.split("\n").filter(item => item.trim())
        })
      }
    />

    <button
      className="copy-button"
      onClick={() => setIsEditing(false)}
    >
      Save Changes
    </button>
  </div>
)}
            <div className="original-card">
              <h3>Original request</h3>
              <p>"{result.original}"</p>
            </div>

            <div className="result-grid">
              <ResultCard title="Confirmed" items={result.confirmed} />
              <ResultCard title="Unclear" items={result.unclear} />
              <ResultCard title="Missing" items={result.missing} />
            </div>

            <div className="bottom-grid">
              <div className="output-card">
                <h3>Deliverables checklist</h3>
                {result.checklist.length > 0 ? (
                  result.checklist.map((item, index) => (
                    <label className="check-item" key={index}>
                      <input type="checkbox" />
                      {item}
                    </label>
                  ))
                ) : (
                  <p>No confirmed deliverables yet.</p>
                )}
              </div>

              <div className="output-card">
                <h3>Questions for your client</h3>
                {result.questions.map((question, index) => (
                  <p className="question" key={index}>
                    {index + 1}. {question}
                  </p>
                ))}
              </div>
            </div>

            <p className="notice">
              Review all generated information before sharing it with your client.
              This initial version uses rule-based analysis.
            </p>
          </section>
        )}
      </main>

      <footer>BriefReady © 2026 | Built to make projects clearer.</footer>
    </div>
  );
}

function ResultCard({ title, items }) {
  return (
    <div className="result-card">
      <h3>{title} <span>{items.length}</span></h3>
      {items.length > 0 ? (
        <ul>
          {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      ) : (
        <p className="empty">No items identified.</p>
      )}
    </div>
  );
}

export default App;