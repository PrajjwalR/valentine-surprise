"use client";

import React, { useEffect, useState } from "react";
import Confetti from "react-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import RomanticCard from "./RomanticCard";

interface CelebrationProps {
  partnerName: string;
  message: string;
  creatorPhone?: string;
  creatorName?: string;
}

const Celebration: React.FC<CelebrationProps> = ({ partnerName, message, creatorPhone, creatorName }) => {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const notifyOnWhatsApp = () => {
    if (!creatorPhone) return;
    const text = `Hey ${creatorName}! I said YES! I just saw your Valentine's Surprise and I'm so happy!`;
    const cleanPhone = creatorPhone.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
        background: "rgba(255, 240, 243, 0.95)",
        backdropFilter: "blur(10px)",
        overflow: "hidden"
      }}
    >
      <Confetti
        width={windowSize.width}
        height={windowSize.height}
        numberOfPieces={150}
        recycle={true}
        colors={["#ff4d6d", "#ffb3c1", "#ff758f", "#c9184a"]}
        drawShape={(ctx) => {
          ctx.beginPath();
          ctx.font = "24px serif";
          const shapes = ["🌹", "❤️", "💖", "🌸"];
          const shape = shapes[Math.floor(Math.random() * shapes.length)];
          ctx.fillText(shape, 0, 0);
          ctx.closePath();
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 1,
          type: "spring",
          stiffness: 100
        }}
        style={{ textAlign: "center", zIndex: 101, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", padding: "1rem" }}
      >
        <motion.div
            animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
            }}
            transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
            }}
            style={{ marginBottom: "1rem" }}
        >
          <Heart fill="var(--primary)" size={80} color="var(--primary)" />
        </motion.div>

        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{ fontSize: "clamp(2rem, 8vw, 4.5rem)", marginBottom: "0.5rem" }}
          className="romantic-text"
        >
          Yay! Forever Yours ❤️
        </motion.h1>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ fontSize: "clamp(1rem, 4vw, 1.5rem)", marginBottom: "1.5rem", color: "var(--foreground)" }}
        >
          I'm the luckiest person, {partnerName}!
        </motion.p>
        
        <motion.div
           initial={{ y: 50, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 1.2, duration: 0.8 }}
           style={{ maxWidth: "500px", width: "100%" }}
        >
            <RomanticCard style={{ padding: "clamp(1.5rem, 5vw, 3rem)", position: "relative", border: "2px solid var(--primary)" }}>
            <div style={{ position: "absolute", top: "-25px", left: "50%", transform: "translateX(-50%)" }}>
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                    <Sparkles size={50} color="var(--primary)" />
                </motion.div>
            </div>
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                style={{ 
                    fontSize: "clamp(1rem, 3.5vw, 1.35rem)", 
                    lineHeight: "1.8", 
                    fontStyle: "italic",
                    color: "var(--foreground)",
                    fontWeight: 500
                }}
            >
                "{message}"
            </motion.p>
            <div style={{ marginTop: "2rem", borderTop: "1px solid var(--card-border)", paddingTop: "1rem" }}>
                <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <Heart fill="var(--primary)" size={32} color="var(--primary)" style={{ margin: "0 auto" }} />
                </motion.div>
            </div>
            </RomanticCard>

            {creatorPhone && (
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3 }}
                    style={{ marginTop: "2rem" }}
                >
                    <button 
                        onClick={notifyOnWhatsApp}
                        style={{
                            padding: "1rem 2rem",
                            background: "#25D366",
                            color: "white",
                            borderRadius: "50px",
                            border: "none",
                            fontSize: "1.2rem",
                            fontWeight: "600",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            gap: "10px",
                            boxShadow: "0 10px 20px rgba(37, 211, 102, 0.3)",
                            width: "100%"
                        }}
                    >
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                        Notify {creatorName} on WhatsApp!
                    </button>
                </motion.div>
            )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Celebration;
