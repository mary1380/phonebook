"use client";

import { useState, useEffect } from "react";

export default function Toast({ type = "success", message, duration = 3000 }) {
  const [visible, setVisible] = useState(true);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const closeTimer = setTimeout(() => {
      setClosing(true);
    }, duration);

    return () => clearTimeout(closeTimer);
  }, [duration]);

  useEffect(() => {
    if (!closing) return;

    const animationTimer = setTimeout(() => {
      setVisible(false);
    }, 300);

    return () => clearTimeout(animationTimer);
  }, [closing]);

  const closeToast = () => {
    setClosing(true);
  };

  if (!visible || !message) return null;

  const styles = {
    success: {
      title: "عملیات موفق",
      color: "text-green-700",
      bg: "bg-green-50",
      headerBg: "bg-green-700",
      border: "border-green-700",
      icon: "/icons/success.svg",
    },
    warning: {
      title: "هشدار",
      color: "text-orange-700",
      bg: "bg-orange-50",
      headerBg: "bg-orange-400",
      border: "border-orange-400",
      icon: "/icons/warning.svg",
    },
    error: {
      title: "خطا",
      color: "text-red-700",
      bg: "bg-red-50",
      headerBg: "bg-red-700",
      border: "border-red-700",
      icon: "/icons/error.svg",
    },
  };

  const style = styles[type];

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`w-80 overflow-hidden rounded-lg border ${style.border} bg-white shadow-lg ${
        closing ? "animate-slide-out" : "animate-slide-in"
      }`}
    >
      {/* Toast Header */}
      <div
        className={`flex items-center gap-2 border-b border-gray-200 px-3 py-2 text-white ${style.headerBg}`}
      >
        <span>
          <img src={style.icon} alt={style.title} width={24} height={24} />
        </span>

        <strong className="ml-auto text-sm">{style.title}</strong>

        <button
          type="button"
          onClick={closeToast}
          aria-label="Close"
          className="text-2xl leading-none text-gray-50 hover:text-gray-700"
        >
          &times;
        </button>
      </div>

      {/* Toast Body */}
      <div className="px-3 py-3 text-sm text-gray-700">{message}</div>
    </div>
  );
}
