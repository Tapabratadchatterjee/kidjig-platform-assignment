"use client";
import { useState, useEffect } from "react";

const words = [
  "AI Agents",
  "Custom Chatbots",
  "Text Analyzers",
  "Image Generators",
  "SaaS Platforms",
];

export default function Typewriter() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor
  useEffect(() => {
    const timeout2 = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  // Typing logic
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 1500); // Wait before deleting
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  // The colored text for the animated part
  return (
    <span className="text-purple-400">
      {`${words[index].substring(0, subIndex)}`}
      <span className={`text-white ml-1 ${blink ? "opacity-100" : "opacity-0"}`}>|</span>
    </span>
  );
}