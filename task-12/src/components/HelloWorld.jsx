import React from "react";

export default function HelloWorld({ name = "World" }) {
  return (
    <section className="hello-box">
      <h1>Hello, World!</h1>
      <p>Welcome to React &amp; JSX, {name}.</p>
    </section>
  );
}
