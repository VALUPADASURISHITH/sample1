import React, { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");

  const handleButtonClick = (value) => {
    if (value === "C") {
      setInput("");
      return;
    }

    if (value === "DEL") {
      setInput((prev) => prev.slice(0, -1));
      return;
    }

    if (value === "=") {
      try {
        // ⚠️ Using eval just for simple demo/learning.
        // Don't use eval in real production apps.
        // eslint-disable-next-line no-eval
        const result = eval(input);
        setInput(String(result));
      } catch (error) {
        setInput("Error");
      }
      return;
    }

    setInput((prev) => prev + value);
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
    "C", "DEL"
  ];

  return (
    <div style={styles.container}>
      <div style={styles.calculator}>
        <div style={styles.display}>{input || "0"}</div>
        <div style={styles.buttons}>
          {buttons.map((btn) => (
            <button
              key={btn}
              style={styles.button}
              onClick={() => handleButtonClick(btn)}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#111827",
  },
  calculator: {
    width: "260px",
    padding: "16px",
    borderRadius: "16px",
    background: "#020617",
    boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
  },
  display: {
    height: "60px",
    marginBottom: "12px",
    padding: "10px",
    borderRadius: "10px",
    background: "#0f172a",
    color: "#e5e7eb",
    fontSize: "24px",
    textAlign: "right",
    overflow: "hidden",
    whiteSpace: "nowrap",
  },
  buttons: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "8px",
  },
  button: {
    padding: "12px 0",
    borderRadius: "10px",
    border: "none",
    background: "#1f2933",
    color: "#e5e7eb",
    fontSize: "18px",
    cursor: "pointer",
    outline: "none",
  },
};
