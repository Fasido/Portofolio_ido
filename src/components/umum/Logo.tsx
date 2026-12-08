/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { motion } from "framer-motion";

// Tipe varian dibiarkan agar tidak terjadi error pada komponen yang memanggil file ini
export type LogoVariant = "monogram" | "geometric" | "circle" | "terminal";

interface LogoProps {
  variant?: LogoVariant;
  size?: number;
  className?: string;
}

export default function Logo({ size = 40, className = "" }: LogoProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`flex items-center justify-center transform-gpu antialiased ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Logo = foto profil bulat (public/logo-fasido.png) */}
      <img
        src="/logo-fasido.png"
        alt="Logo Fasido"
        className="rounded-full"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: 'translateZ(0)'
        }}
      />
    </motion.div>
  );
}