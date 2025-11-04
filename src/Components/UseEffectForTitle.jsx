import React, { useState, useEffect } from "react";

export default function UseEffectForTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    alert("Component is mounted");
  }, []);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <button
        onClick={() => {
          setCount((count) => count + 1);
        }}
      >
        Click
      </button>
      <h1>Count: {count}</h1>
    </div>
  );
}
