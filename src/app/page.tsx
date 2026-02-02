"use client";

import React, { useState, useEffect } from "react";
import { Heart, Send, Copy, CheckCircle2, Sparkles, PartyPopper } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import RomanticCard from "@/components/RomanticCard";
import RomanticInput from "@/components/RomanticInput";
import RomanticButton from "@/components/RomanticButton";
import { saveSurprise, db } from "@/lib/firebase";
import { onSnapshot, doc } from "firebase/firestore";

export default function Home() {
  const [formData, setFormData] = useState({
    creatorName: "",
    partnerName: "",
    age: "",
    whenMet: "",
    whereMet: "",
    message: "",
    creatorPhone: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [generatedId, setGeneratedId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  // Real-time listener for acceptance
  useEffect(() => {
    if (!generatedId) return;

    console.log("Setting up listener for:", generatedId);
    const unsub = onSnapshot(doc(db, "surprises", generatedId), (docSnap) => {
      if (docSnap.exists() && docSnap.data().isAccepted) {
        setIsAccepted(true);
      }
    });

    return () => unsub();
  }, [generatedId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const id = await saveSurprise(formData);
      setGeneratedId(id);
    } catch (error: any) {
      alert(`Failed to save: ${error.message || "Unknown error"}`);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!generatedId) return;
    const url = `${window.location.origin}/v/${generatedId}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareToWhatsApp = () => {
    if (!generatedId) return;
    const url = `${window.location.origin}/v/${generatedId}`;
    const text = `Hey ${formData.partnerName}! I have a special Valentine's Surprise for you. Check it out here: ${url}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        minHeight: "100vh",
      }}
    >
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{ textAlign: "center", marginBottom: "2rem" }}
      >
        <h1 style={{ fontSize: "clamp(2rem, 8vw, 3.5rem)", marginBottom: "0.5rem" }} className="romantic-text">
          Valentine Surprise <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ display: "inline-block" }}
          >
            <Heart fill="var(--primary)" size={32} color="var(--primary)" />
          </motion.span>
        </h1>
        <p style={{ color: "var(--foreground)", opacity: 0.8, fontSize: "clamp(0.9rem, 3vw, 1.1rem)", padding: "0 1rem" }}>
          Create a magical moment for your special someone.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {isAccepted ? (
          <motion.div
            key="accepted"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{ width: "100%", display: "flex", justifyContent: "center" }}
          >
            <RomanticCard style={{ textAlign: "center", border: "3px solid var(--primary)" }}>
              <motion.div
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                style={{ marginBottom: "1.5rem" }}
              >
                <PartyPopper size={80} color="var(--primary)" style={{ margin: "0 auto" }} />
              </motion.div>
              <h2 className="romantic-text" style={{ fontSize: "clamp(2rem, 7vw, 3rem)", marginBottom: "1rem" }}>
                THEY SAID YES! 🎉
              </h2>
              <p style={{ fontSize: "1.2rem", marginBottom: "2rem", color: "var(--foreground)" }}>
                Congratulations! {formData.partnerName} has accepted your Valentine's Surprise! 💖
              </p>
              <RomanticButton fullWidth onClick={() => {
                setGeneratedId(null);
                setIsAccepted(false);
              }}>
                Create Another Surprise <Heart size={20} style={{ marginLeft: "8px" }} />
              </RomanticButton>
            </RomanticCard>
          </motion.div>
        ) : !generatedId ? (
          <motion.div
            key="form"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            style={{ width: "100%", display: "flex", justifyContent: "center" }}
          >
            <RomanticCard>
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
              >
                <RomanticInput
                  label="Your Name"
                  name="creatorName"
                  placeholder="e.g. Romeo"
                  required
                  value={formData.creatorName}
                  onChange={handleChange}
                />
                <RomanticInput
                  label="Your WhatsApp Number (for notification)"
                  name="creatorPhone"
                  placeholder="e.g. +1234567890"
                  required
                  value={formData.creatorPhone}
                  onChange={handleChange}
                />
                <RomanticInput
                  label="Partner's Name"
                  name="partnerName"
                  placeholder="e.g. Juliet"
                  required
                  value={formData.partnerName}
                  onChange={handleChange}
                />
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <div style={{ flex: "1 1 120px" }}>
                    <RomanticInput
                      label="Partner's Age"
                      name="age"
                      type="number"
                      placeholder="21"
                      required
                      value={formData.age}
                      onChange={handleChange}
                    />
                  </div>
                  <div style={{ flex: "1 1 200px" }}>
                    <RomanticInput
                      label="When did you meet?"
                      name="whenMet"
                      placeholder="e.g. Last Summer"
                      required
                      value={formData.whenMet}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <RomanticInput
                  label="Where did you first meet?"
                  name="whereMet"
                  placeholder="e.g. At the library"
                  required
                  value={formData.whereMet}
                  onChange={handleChange}
                />
                <RomanticInput
                  label="A Lovely Message"
                  name="message"
                  isTextArea
                  placeholder="Tell them how much they mean to you..."
                  required
                  value={formData.message}
                  onChange={handleChange}
                />

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <RomanticButton
                    type="submit"
                    disabled={isLoading}
                    fullWidth
                    style={{ marginTop: "1rem" }}
                    >
                    {isLoading ? (
                        "Creating Magic..."
                    ) : (
                        <>
                        Create Surprise <Sparkles size={18} style={{ marginLeft: "8px" }} />
                        </>
                    )}
                    </RomanticButton>
                </motion.div>
              </form>
            </RomanticCard>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            style={{ width: "100%", display: "flex", justifyContent: "center" }}
          >
            <RomanticCard style={{ textAlign: "center" }}>
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                style={{ marginBottom: "1.5rem" }}
              >
                <CheckCircle2 size={70} color="#c9184a" style={{ margin: "0 auto" }} />
              </motion.div>
              <h2 className="romantic-text" style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
                Surprise Created!
              </h2>
              <p style={{ marginBottom: "1.5rem", fontSize: "1rem", color: "var(--foreground)" }}>
                Share this magical link with <b>{formData.partnerName}</b>:
              </p>
              
              <motion.div 
                whileHover={{ scale: 1.02 }}
                style={{ 
                    background: "rgba(255, 255, 255, 0.6)", 
                    padding: "1.2rem", 
                    borderRadius: "0.8rem",
                    wordBreak: "break-all",
                    marginBottom: "1.5rem",
                    fontSize: "0.9rem",
                    border: "2px dashed var(--primary)",
                    cursor: "pointer"
                }}
                onClick={copyToClipboard}
              >
                {`${window.location.origin}/v/${generatedId}`}
              </motion.div>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={{ display: "flex", gap: "1rem" }}>
                  <RomanticButton variant="outline" fullWidth onClick={copyToClipboard}>
                    {copied ? (
                      <>Copied! <CheckCircle2 size={18} style={{ marginLeft: "8px" }} /></>
                    ) : (
                      <>Copy Link <Copy size={18} style={{ marginLeft: "8px" }} /></>
                    )}
                  </RomanticButton>
                  <RomanticButton fullWidth onClick={() => setGeneratedId(null)}>
                    New <Send size={18} style={{ marginLeft: "8px" }} />
                  </RomanticButton>
                </div>
                
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <button 
                    onClick={shareToWhatsApp}
                    style={{
                      width: "100%",
                      padding: "1rem",
                      background: "#25D366",
                      color: "white",
                      borderRadius: "var(--radius)",
                      border: "none",
                      fontSize: "1.1rem",
                      fontWeight: "600",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      gap: "10px",
                      boxShadow: "0 4px 12px rgba(37, 211, 102, 0.3)"
                    }}
                  >
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    Share on WhatsApp
                  </button>
                </motion.div>
                <p style={{ fontSize: "0.8rem", color: "var(--foreground)", opacity: 0.6, marginTop: "0.5rem" }}>
                    Keep this page open to see when they accept!
                </p>
              </div>
            </RomanticCard>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
