"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import { Heart, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import RomanticCard from "@/components/RomanticCard";
import RomanticButton from "@/components/RomanticButton";
import Celebration from "@/components/Celebration";
import { getSurprise, acceptSurprise, SurpriseData } from "@/lib/firebase";

export default function PartnerPage() {
  const { id } = useParams();
  const [data, setData] = useState<SurpriseData | null>(null);
  const [loading, setLoading] = useState(true);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [showCelebration, setShowCelebration] = useState(false);
  const [attempts, setAttempts] = useState(0);
  
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (id && typeof id === "string") {
      getSurprise(id).then((surprise) => {
        setData(surprise);
        setLoading(false);
      });
    }
  }, [id]);

  const handleYes = async () => {
    if (id && typeof id === "string") {
      try {
        await acceptSurprise(id);
      } catch (error) {
        console.error("Failed to notify creator:", error);
      }
    }
    setShowCelebration(true);
  };

  const moveNoButton = () => {
    if (!containerRef.current) return;
    
    // Calculate a random position within the viewport, but away from the current one
    const padding = 100;
    const maxX = window.innerWidth - padding * 2;
    const maxY = window.innerHeight - padding * 2;
    
    const newX = (Math.random() - 0.5) * maxX;
    const newY = (Math.random() - 0.5) * maxY;
    
    setNoButtonPos({ x: newX, y: newY });
    setAttempts(prev => prev + 1);
  };

  if (loading) {
    return (
      <main style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh" }}>
        <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
            <Loader2 size={48} color="var(--primary)" />
        </motion.div>
      </main>
    );
  }

  if (!data) {
    return (
      <main style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh" }}>
        <RomanticCard style={{ textAlign: "center" }}>
          <h2 className="romantic-text" style={{ fontSize: "2rem" }}>Oops!</h2>
          <p>This surprise seems to have vanished into thin air...</p>
        </RomanticCard>
      </main>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {showCelebration ? (
        <motion.div
          key="celebration"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Celebration 
            partnerName={data.partnerName} 
            message={data.message} 
            creatorPhone={data.creatorPhone}
            creatorName={data.creatorName}
          />
        </motion.div>
      ) : (
        <motion.main
          key="question"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          ref={containerRef}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            minHeight: "100vh",
            position: "relative",
            overflow: "hidden"
          }}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ 
                type: "spring", 
                stiffness: 260, 
                damping: 20 
            }}
          >
            <RomanticCard className="glass" style={{ textAlign: "center", zIndex: 10, position: "relative" }}>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ marginBottom: "1rem" }}
              >
                <Heart fill="var(--primary)" size={60} color="var(--primary)" style={{ margin: "0 auto" }} />
              </motion.div>

              <h1 style={{ fontSize: "clamp(2rem, 8vw, 2.8rem)", marginBottom: "1rem" }} className="romantic-text">
                Hey {data.partnerName}!
              </h1>
              
              <p style={{ fontSize: "clamp(1.2rem, 5vw, 1.6rem)", marginBottom: "2.5rem", fontWeight: 600, color: "var(--foreground)", padding: "0 0.5rem" }}>
                Will you be my Valentine? 🌹
              </p>

              <div style={{ 
                display: "flex", 
                gap: "0.25rem", 
                justifyContent: "center", 
                alignItems: "center", 
                minHeight: "100px",
                position: "relative",
                width: "100%",
                padding: "0.5rem"
              }}>
                <motion.div
                  animate={{ 
                    scale: attempts === 0 ? 0.6 : Math.min(1 + attempts * 0.15, 2.5)
                  }}
                  transition={{ type: "spring", stiffness: 100, damping: 10 }}
                  whileHover={{ scale: (attempts === 0 ? 0.7 : Math.min(1.1 + attempts * 0.15, 2.6)) }}
                  whileTap={{ scale: 0.95 }}
                  style={{ 
                    borderRadius: "50px", 
                    overflow: "hidden",
                    zIndex: 20,
                    flexShrink: 0,
                    transformOrigin: "center center"
                  }}
                >
                  <RomanticButton 
                    style={{ 
                      padding: attempts === 0 ? "0.6rem 1rem" : "1rem 2rem", 
                      fontSize: attempts === 0 ? "0.9rem" : "1.2rem", 
                      borderRadius: "50px",
                      whiteSpace: "nowrap"
                    }}
                    onClick={handleYes}
                  >
                    Yes! Of course 💖
                  </RomanticButton>
                </motion.div>
                
                <motion.button
                  animate={{ 
                    x: noButtonPos.x, 
                    y: noButtonPos.y,
                    scale: attempts === 0 ? 1.1 : 1
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 150, 
                    damping: 15,
                    mass: 0.8
                  }}
                  onMouseEnter={moveNoButton}
                  onClick={moveNoButton}
                   style={{
                    padding: "0.6rem 1.2rem",
                    background: "#F0F0F0",
                    color: "#666",
                    border: "1px solid #DDD",
                    borderRadius: "50px",
                    fontSize: "0.9rem",
                    fontWeight: 500,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    position: attempts > 0 ? "absolute" : "relative",
                    zIndex: 15,
                    maxWidth: "100%"
                  }}
                >
                  {attempts === 0 ? "Try me please 😭" : attempts > 5 ? "Wait, why? 😢" : attempts > 2 ? "No? 🥺" : "No 😢"}
                </motion.button>
              </div>

              {attempts > 0 && (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ marginTop: "1.5rem", fontSize: "0.9rem", color: "var(--primary)", fontWeight: 500 }}
                >
                   {attempts > 3 ? "I'll keep moving until you say Yes! 😉" : "Too slow! 💨"}
                </motion.p>
              )}
            </RomanticCard>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 1 }}
            style={{ 
              marginTop: "3rem", 
              fontSize: "1rem", 
              color: "var(--foreground)",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}
          >
            created with love by {data.creatorName} <Sparkles size={16} />
          </motion.div>
        </motion.main>
      )}
    </AnimatePresence>
  );
}
