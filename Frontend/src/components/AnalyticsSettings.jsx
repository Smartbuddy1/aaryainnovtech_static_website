import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { setAnalyticsEnabled, trackProduct } from "../analytics.js";
import "./AnalyticsSettings.css";

const preferenceKey = "aarya-analytics-consent";

function readChoice() {
  try {
    const value = window.localStorage.getItem(preferenceKey);
    if (value === "allow" || value === "decline") return value;
  } catch {
    // The current tab can still hold a choice when storage is unavailable.
  }
  return null;
}

export default function AnalyticsSettings({ product, ready }) {
  const [choice, setChoice] = useState(null);
  const [editing, setEditing] = useState(false);
  const settings = useRef(null);
  const decline = useRef(null);

  useEffect(() => {
    setChoice(readChoice());
    const sync = (event) => {
      if (event.key === preferenceKey || event.key === null) setChoice(readChoice());
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    setAnalyticsEnabled(choice === "allow");
    trackProduct(product);
  }, [choice, product]);

  useEffect(() => {
    if (editing) decline.current?.focus({ preventScroll: true });
  }, [editing]);

  function save(value) {
    try {
      window.localStorage.setItem(preferenceKey, value);
    } catch {
      // Keep the preference in memory for this visit.
    }
    setChoice(value);
    setEditing(false);
    if (editing) settings.current?.focus({ preventScroll: true });
  }

  const show = ready && (!choice || editing);
  return (
    <>
      <button type="button" ref={settings} aria-expanded={show} onClick={() => setEditing(true)}>
        Cookie settings
      </button>
      {show && createPortal(
        <aside className="analytics-choice" aria-labelledby="analytics-heading">
          <strong id="analytics-heading">Allow analytics cookies?</strong>
          <p>
            Google Analytics helps us understand which products people view and how they contact us.{" "}
            <a href="/privacy-policy">Privacy policy</a>
          </p>
          <div>
            <button type="button" ref={decline} onClick={() => save("decline")}>Decline</button>
            <button type="button" onClick={() => save("allow")}>Allow</button>
          </div>
        </aside>,
        document.body,
      )}
    </>
  );
}
