import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button>+</button>
          <div>{count}</div>
      <button>-</button>
    </div>
  );
}
