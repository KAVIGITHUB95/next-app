"use client";
import React, { useEffect, useState } from "react";

export default function ClientTime() {
  const [time, setTime] = useState("");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setTime(new Date().toLocaleString());
  }, []);

  if (!isMounted) return <p></p>;
  return <p>{time}</p>;
}
