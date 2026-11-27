import React from "react";
import HelloWorld from "./components/HelloWorld.jsx";
import DynamicExpressions from "./components/DynamicExpressions.jsx";

export default function App() {
  const developer = "Harsh";
  const topics = ["Vite Setup", "JSX Syntax", "Functional Components", "Dynamic Expressions"];

  return (
    <main className="app-shell">
      <header className="hero-card">
        <span className="badge">Task 12 &bull; React + Vite</span>
        <HelloWorld name={developer} />
        <p className="subtitle">
          Built with Vite and React using JSX components and dynamic JavaScript expressions.
        </p>
      </header>

      <DynamicExpressions topics={topics} completedCount={12} totalCount={12} />
    </main>
  );
}
