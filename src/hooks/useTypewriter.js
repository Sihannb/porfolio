import { useEffect, useState } from "react";

export default function useTypewriter(text, speed = 60, start = true) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!start) return;
    setDisplayed("");
    setDone(false);
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        setDone(true);
      }
    }, speed);
    
    return () => clearInterval(id);
  }, [text, speed, start]);
  return { displayed, done };
}
