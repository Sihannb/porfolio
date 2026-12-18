import { useEffect, useState } from "react";

export default function useTypewriter(text, speed = 60, start = true) {
  const [typing, setTyping] = useState({
    text: "",
    index: 0,
  });

  useEffect(() => {
    if (!start) return;

    const id = setInterval(() => {
      setTyping((previous) => {
        if (previous.text !== text) {
          return {
            text,
            index: Math.min(1, text.length),
          };
        }

        return {
          text,
          index: Math.min(previous.index + 1, text.length),
        };
      });
    }, speed);

    return () => clearInterval(id);
  }, [text, speed, start]);

  const displayed = typing.text === text ? text.slice(0, typing.index) : "";

  const done = start && typing.text === text && typing.index >= text.length;

  return { displayed, done };
}
