"use client";

import { useState } from "react";

export default function TombolTema() {
  const [gelap, setGelap] = useState(false);

  const toggleTema = () => {
    const temaBaru = !gelap;

    document.documentElement.classList.toggle("dark", temaBaru);
    setGelap(temaBaru);
  };

  return (
    <button
      type="button"
      onClick={toggleTema}
      className="rounded-lg bg-utama px-4 py-2 font-semibold text-white hover:opacity-90"
    >
      {gelap ? "Mode Terang" : "Mode Gelap"}
    </button>
  );
}