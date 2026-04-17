import React, { useState } from "react";
import converter from "./utils/utils";

/**
 * Component Styles
 * Defined outside the component to prevent re-creation on every render.
 */
const styles = {
  container: {
    width: "100%",
    maxWidth: "450px",
    padding: "32px",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    border: "1px solid #f0f0f0",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  header: {
    marginBottom: "24px",
    textAlign: "center",
  },
  title: {
    fontSize: "1.6rem",
    fontWeight: "700",
    color: "#111827",
    margin: "0 0 8px 0",
    letterSpacing: "-0.02em",
  },
  subtitle: {
    fontSize: "0.875rem",
    color: "#6b7280",
    margin: 0,
  },
  inputWrapper: {
    marginBottom: "24px",
  },
  input: {
    width: "100%",
    padding: "16px",
    fontSize: "1.1rem",
    borderRadius: "12px",
    border: "2px solid #e5e7eb",
    outline: "none",
    boxSizing: "border-box" ,
    transition: "all 0.2s ease", 
    fontFamily: "inherit",
  },
  resultArea: {
    minHeight: "110px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    backgroundColor: "#f9fafb",
    borderRadius: "12px",
    border: "1px solid #f3f4f6",
    transition: "all 0.3s ease",
  },
  resultText: {
    fontSize: "1.25rem",
    fontWeight: "600",
    margin: 0,
    textAlign: "center",
    lineHeight: "1.6",
    color: "#111827",
  },
  emptyState: {
    color: "#9ca3af",
    fontSize: "1rem",
    fontWeight: "400",
  }
};

/**
 * ConverterDisplay Component
 * Provides a user interface for converting numeric values to English words.
 */
const ConverterDisplay = () => {
  const [inputValue, setInputValue] = useState("");
  const [convertedText, setConvertedText] = useState("");

  /**
   * Prevents invalid characters from being entered at the keyboard level.
   * Restricts: '+', '-', 'e', and decimal points.
   */
  const handleKeyDown = (e) => {
    const invalidChars = ["e", "E", "+", "-", "."];
    if (invalidChars.includes(e.key)) {
      e.preventDefault();
    }
  };

  /**
   * Synchronizes input state and triggers conversion logic.
   */
  const onValueChange = (event) => {
    const value = event.target.value;
    setInputValue(value);

    if (value === "") {
      setConvertedText("");
      return;
    }

    // Call the conversion utility with the numeric value
    const result = converter(Number(value));
    setConvertedText(result);
  };

  // Determine if the current result is an error message
  const isError = convertedText.startsWith("Please");

  const [isFocused, setIsFocused] = useState(false);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2 style={styles.title}>Numeric Converter</h2>
        <p style={styles.subtitle}>Translate numbers into English words</p>
      </header>

      <div style={styles.inputWrapper}>
       <input
  type="number"
  style={{
    ...styles.input,
    borderColor: isError ? "#ef4444" : isFocused ? "#3b82f6" : "#e5e7eb",
    boxShadow: isFocused && !isError ? "0 0 0 4px rgba(59, 130, 246, 0.1)" : "none",
  }}
  onFocus={() => setIsFocused(true)}
  onBlur={() => setIsFocused(false)}
  placeholder="Enter a number (e.g. 525)"
  value={inputValue}
  onChange={onValueChange}
  onKeyDown={handleKeyDown}
/>
      </div>

      <main 
        style={{
          ...styles.resultArea,
          backgroundColor: isError ? "#fef2f2" : "#f9fafb"
        }}
      >
        {convertedText ? (
          <p style={{
            ...styles.resultText,
            color: isError ? "#b91c1c" : "#111827",
          }}>
            {convertedText}
          </p>
        ) : (
          <span style={styles.emptyState}>Waiting for input...</span>
        )}
      </main>
    </div>
  );
};

export default ConverterDisplay;
