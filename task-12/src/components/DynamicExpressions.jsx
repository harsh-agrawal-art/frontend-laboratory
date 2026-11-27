import React, { useState } from "react";

export default function DynamicExpressions({ topics, completedCount, totalCount }) {
  const [clicks, setClicks] = useState(0);
  const progressPercent = Math.round((completedCount / totalCount) * 100);
  const currentYear = new Date().getFullYear();

  return (
    <section className="card">
      <h2>Dynamic JSX Expressions</h2>
      <p>
        Progress: <strong>{completedCount}</strong> / <strong>{totalCount}</strong> ({progressPercent}%)
      </p>
      <p>Current Year Expression: <strong>{currentYear}</strong></p>
      <p>
        Interactive Counter: <strong>{clicks}</strong>{" "}
        ({clicks % 2 === 0 ? "Even" : "Odd"})
      </p>
      <button type="button" onClick={() => setClicks((c) => c + 1)}>
        Increment Counter
      </button>

      <h3>Covered Concepts</h3>
      <ul>
        {topics.map((topic, index) => (
          <li key={topic}>
            {index + 1}. {topic}
          </li>
        ))}
      </ul>
    </section>
  );
}
