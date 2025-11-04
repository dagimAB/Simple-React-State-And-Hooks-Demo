import React, {useState} from 'react'

export default function IncreaseDecreaseCount() {

    const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Counter with three buttons</h1>
      <h2>Count: {count} </h2>

      <div>
        <button
          onClick={() => {
            setCount((count) => count + 1);
          }}
        >
          Increase
        </button>

        <button
          onClick={() => {
            setCount((count) => count - 1);
          }}
        >
          Decrease
        </button>

        <button
          onClick={() => {
            setCount(() => 0);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
