import { useEffect, useState } from "react";

export default function AnimatedCounter({ target, suffix="" }) {

  const [count, setCount] = useState(0);

  useEffect(() => {

    let start = 0;

    const end = parseInt(target);

    if (start === end) return;

    let total = 40;

    let increment = end / total;

    let timer = setInterval(() => {

      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }

    }, 40);

  }, [target]);

  return (
    <span>
      {count}{suffix}
    </span>
  );
}
