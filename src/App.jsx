
import { useState } from "react";
import "./App.css";

function App() {
  const [request, setRequest] = useState("");
  const [result, setResult] = useState(null);
  const [isEditing, setIsEditing] = useState(false);



async function analyseRequest() {
  if (!request.trim()) {
    alert("Please enter a project request first.");
    return;
  }

  try {
    setIsEditing(false);

    const response = await fetch("https://briefready-api-eyyg.onrender.com/api/analyse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ request }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Analysis failed.");
    }

    setResult(data);
  } catch (error) {
    console.error("BriefReady error:", error);
    alert(error.message || "Could not connect to the AI server. Please try again.");
  }
}



  // Copy the generated brief
  function copyBrief() {
    if (!result) return;

    const content = `
BRIEFREADY - PROJECT BRIEF

ORIGINAL REQUEST:
${result.original}

CONFIRMED REQUIREMENTS:
${result.confirmed.join("\n") || "None identified"}

UNCLEAR REQUIREMENTS:
${result.unclear.join("\n") || "None identified"}

MISSING DECISIONS:
${result.missing.join("\n") || "None identified"}

DELIVERABLES CHECKLIST:
${result.checklist.map((item) => "[ ] " + item).join("\n") || "No suggested deliverables generated"}

CLIENT QUESTIONS:
${result.questions.join("\n") || "No additional questions"}
`;

    navigator.clipboard.writeText(content)
      .then(() => alert("Brief copied successfully!"))
      .catch(() => alert("Copy failed. Please copy the text manually."));
  }

  // Update one editable section
  function updateSection(section, value) {
    setResult((previous) => ({
      ...previous,
      [section]: value.split("\n").filter((item) => item.trim())
    }));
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
          <label htmlFor="request">
            Paste your client's project request
          </label>

          <textarea
            id="request"
            placeholder="Example: I need a modern e-commerce website with all essential features. Please complete it ASAP..."
            value={request}
            onChange={(event) => setRequest(event.target.value)}
          />

          <div className="input-footer">
            <span>{request.length} characters</span>
            <button onClick={analyseRequest}>
              Analyse Request →
            </button>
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
                <p>Make corrections before copying your brief.</p>

                <label>Confirmed requirements</label>
                <textarea
                  className="editable-result"
                  value={result.confirmed.join("\n")}
                  onChange={(e) =>
                    updateSection("confirmed", e.target.value)
                  }
                />

                <label>Unclear requirements</label>
                <textarea
                  className="editable-result"
                  value={result.unclear.join("\n")}
                  onChange={(e) =>
                    updateSection("unclear", e.target.value)
                  }
                />

                <label>Missing decisions</label>
                <textarea
                  className="editable-result"
                  value={result.missing.join("\n")}
                  onChange={(e) =>
                    updateSection("missing", e.target.value)
                  }
                />

                <label>Deliverables checklist</label>
                <textarea
                  className="editable-result"
                  value={result.checklist.join("\n")}
                  onChange={(e) =>
                    updateSection("checklist", e.target.value)
                  }
                />

                <label>Client questions</label>
                <textarea
                  className="editable-result"
                  value={result.questions.join("\n")}
                  onChange={(e) =>
                    updateSection("questions", e.target.value)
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
              <ResultCard
                title="Confirmed"
                items={result.confirmed}
              />

              <ResultCard
                title="Unclear"
                items={result.unclear}
              />

              <ResultCard
                title="Missing"
                items={result.missing}
              />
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
                  <p>No suggested deliverables identified yet.</p>
                )}
              </div>

              <div className="output-card">
                <h3>Questions for your client</h3>

                {result.questions.length > 0 ? (
                  result.questions.map((question, index) => (
                    <p className="question" key={index}>
                      {index + 1}. {question}
                    </p>
                  ))
                ) : (
                  <p>No additional questions identified.</p>
                )}
              </div>
            </div>

            <p className="notice">
              Review all generated information before sharing it with your client.
              Suggested deliverables are not confirmed requirements.
              This version uses rule-based analysis.
            </p>
          </section>
        )}
      </main>

      <footer>
        BriefReady © 2026 | Built to make projects clearer.
      </footer>
    </div>
  );
}

function ResultCard({ title, items }) {
  return (
    <div className="result-card">
      <h3>
        {title} <span>{items.length}</span>
      </h3>

      {items.length > 0 ? (
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="empty">No items identified.</p>
      )}
    </div>
  );
}

export default App;
