import React, { useRef, useState } from "react";
import { X, Check, Upload, RefreshCw } from "lucide-react";
import { useBackground } from "../contexts/BackgroundContext";

/* ─── Image catalogue ─────────────────────────────────────────
   Photos from Unsplash (unsplash.com) — free-to-use licence.
────────────────────────────────────────────────────────────── */

const thumb = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=300&h=440&fit=crop&auto=format&q=80`;

const full = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=900&h=1400&fit=crop&auto=format&q=90`;

interface BgPhoto { id: string; thumb: string; full: string; }

const photo = (id: string): BgPhoto => ({ id, thumb: thumb(id), full: full(id) });

const CATALOGUE: Record<string, BgPhoto[]> = {
  Nature: [
    photo("1586853211885-d69f5be5ce9f"),
    photo("1767286669935-e466c9ebb881"),
    photo("1556760277-ea9fb5b22a94"),
    photo("1640972405119-926dbb360570"),
    photo("1690942566357-90489170ebd2"),
    photo("1711025009379-77e37f1ff77c"),
    photo("1708658549824-7894f842b29d"),
    photo("1544249586-6bbc9027da56"),
    photo("1723561791365-cf12c5cb4c6a"),
  ],
  Abstract: [
    photo("1726412362671-3f18239d17bd"),
    photo("1620595134556-ec22ae19753f"),
    photo("1630756377422-7cfae60dd550"),
    photo("1767482712476-7b72663a0120"),
  ],
  Gradient: [
    photo("1770954098194-5521c9eb68a1"),
    photo("1758551059627-e891d671e010"),
    photo("1712530355276-0e8b758fe66b"),
  ],
  Animals: [
    photo("1722554085798-d1f3f1112988"),
    photo("1767978614407-de68168e7471"),
    photo("1768113802229-28b1cb989152"),
    photo("1693214604880-fccc147e7b3d"),
  ],
};

const CATEGORIES = ["Upload", "Nature", "Abstract", "Gradient", "Animals"] as const;
type Category = (typeof CATEGORIES)[number];

/* ── Upload Tab ─────────────────────────────────────────────── */
function UploadTab({
  selectedUrl,
  uploadedUrl,
  onSelectUrl,
  onUploaded,
}: {
  selectedUrl: string | null;
  uploadedUrl: string | null;
  onSelectUrl: (url: string) => void;
  onUploaded: (url: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const url = ev.target?.result as string;
      onUploaded(url);
      onSelectUrl(url);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ padding: "0 2px" }}>
      <div
        onClick={() => fileRef.current?.click()}
        style={{
          border: "2px dashed #4361EE",
          borderRadius: 18,
          padding: "32px 20px",
          textAlign: "center",
          cursor: "pointer",
          background: "#F0F3FF",
          marginBottom: 16,
        }}
      >
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#4361EE18", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
          <Upload size={24} color="#4361EE" strokeWidth={2} />
        </div>
        <div style={{ fontWeight: 600, fontSize: 14, color: "#4361EE", marginBottom: 4 }}>Tap to upload a photo</div>
        <div style={{ fontSize: 11, color: "#9EA7B1", fontWeight: 400 }}>Choose from your gallery · JPG, PNG, WEBP</div>
      </div>
      <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />

      {uploadedUrl && (
        <div>
          <div style={{ fontWeight: 600, fontSize: 12, color: "#9EA7B1", marginBottom: 8, letterSpacing: 0.3 }}>YOUR UPLOAD</div>
          <div
            onClick={() => onSelectUrl(uploadedUrl)}
            style={{
              borderRadius: 16,
              overflow: "hidden",
              position: "relative",
              cursor: "pointer",
              border: selectedUrl === uploadedUrl ? "3px solid #4361EE" : "3px solid transparent",
              boxSizing: "border-box",
            }}
          >
            <img src={uploadedUrl} alt="uploaded" style={{ width: "100%", height: 180, objectFit: "cover", display: "block" }} />
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.25)", pointerEvents: "none" }} />
            {selectedUrl === uploadedUrl && (
              <div style={{ position: "absolute", top: 10, right: 10, width: 26, height: 26, borderRadius: "50%", background: "#4361EE", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(67,97,238,0.5)" }}>
                <Check size={13} color="#fff" strokeWidth={3} />
              </div>
            )}
          </div>
          <button
            onClick={() => fileRef.current?.click()}
            style={{ marginTop: 10, width: "100%", height: 40, borderRadius: 12, border: "1.5px solid #4361EE", background: "transparent", fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: 13, color: "#4361EE", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}
          >
            <RefreshCw size={14} color="#4361EE" strokeWidth={2} />
            Replace photo
          </button>
        </div>
      )}
    </div>
  );
}

/* ── Full-screen confirmation step ──────────────────────────── */
function ConfirmScreen({
  imageUrl,
  onConfirm,
  onBack,
}: {
  imageUrl: string;
  onConfirm: () => void;
  onBack: () => void;
}) {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 600, fontFamily: "'Montserrat', sans-serif" }}>
      {/* Full-bleed background image */}
      <img
        src={imageUrl}
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* Dark overlay — same as BgHeader custom overlay */}
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.42)", pointerEvents: "none" }} />

      {/* Decorative circle — matches BgHeader */}
      <div style={{ position: "absolute", top: -68, left: -66, width: 200, height: 200, borderRadius: "50%", background: "rgba(66,133,244,0.22)", pointerEvents: "none" }} />

      {/* Frosted UI skeleton — mimics the live app layout */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          height: "calc(100% - 200px)",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          padding: "52px 20px 0",
        }}
      >
        {/* Header bar skeleton */}
        <div
          style={{
            height: 48,
            borderRadius: 16,
            backdropFilter: "blur(25px)",
            WebkitBackdropFilter: "blur(25px)",
            background: "rgba(255,255,255,0.14)",
            border: "0.5px solid rgba(255,255,255,0.28)",
          }}
        />

        {/* Balance pill skeleton */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: 4 }}>
          <div
            style={{
              height: 22,
              width: 120,
              borderRadius: 11,
              backdropFilter: "blur(25px)",
              WebkitBackdropFilter: "blur(25px)",
              background: "rgba(255,255,255,0.12)",
              border: "0.5px solid rgba(255,255,255,0.22)",
            }}
          />
        </div>

        {/* Balance number skeleton */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div
            style={{
              height: 38,
              width: 210,
              borderRadius: 12,
              backdropFilter: "blur(25px)",
              WebkitBackdropFilter: "blur(25px)",
              background: "rgba(255,255,255,0.15)",
              border: "0.5px solid rgba(255,255,255,0.28)",
            }}
          />
        </div>

        {/* Quick actions glass bar */}
        <div
          style={{
            height: 66,
            borderRadius: 18,
            backdropFilter: "blur(25px)",
            WebkitBackdropFilter: "blur(25px)",
            background: "rgba(0,0,0,0.15)",
            border: "0.5px solid rgba(255,255,255,0.5)",
          }}
        />

        {/* White bottom sheet skeleton */}
        <div
          style={{
            flex: 1,
            borderRadius: "30px 30px 0 0",
            backdropFilter: "blur(25px)",
            WebkitBackdropFilter: "blur(25px)",
            background: "rgba(255,255,255,0.18)",
            border: "0.5px solid rgba(255,255,255,0.3)",
            marginTop: 4,
          }}
        />
      </div>

      {/* Bottom sheet — Confirm / Cancel */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: "#fff",
          borderRadius: "24px 24px 0 0",
          padding: "16px 24px 36px",
          boxShadow: "0 -8px 40px rgba(0,0,0,0.18)",
        }}
      >
        {/* Handle */}
        <div style={{ width: 36, height: 4, borderRadius: 2, background: "#E5E7EB", margin: "0 auto 20px" }} />

        <button
          onClick={onConfirm}
          style={{
            width: "100%",
            height: 52,
            background: "#4361EE",
            color: "#fff",
            borderRadius: 16,
            border: "none",
            cursor: "pointer",
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 600,
            fontSize: 16,
            marginBottom: 14,
            boxShadow: "0 4px 20px rgba(67,97,238,0.4)",
          }}
        >
          Confirm
        </button>

        <button
          onClick={onBack}
          style={{
            width: "100%",
            height: 44,
            background: "transparent",
            color: "#4361EE",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 600,
            fontSize: 15,
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

/* ── Main Picker ─────────────────────────────────────────────── */
export function BackgroundPicker() {
  const { background, setBackground, setShowPicker } = useBackground();

  const [activeCategory, setActiveCategory] = useState<Category>("Nature");
  const [selectedFull, setSelectedFull] = useState<string | null>(background.url);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSelectPhoto = (p: BgPhoto) => {
    setSelectedFull(p.full);
  };

  const handleSelectUrl = (url: string) => {
    setSelectedFull(url);
  };

  const handleConfirm = () => {
    if (selectedFull) {
      setBackground({ url: selectedFull });
    }
    setShowPicker(false);
  };

  const photos = CATALOGUE[activeCategory as keyof typeof CATALOGUE] ?? [];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 500,
        display: "flex",
        flexDirection: "column",
        background: "#F4F6FF",
        fontFamily: "'Montserrat', sans-serif",
      }}
    >
      {/* ── Header ── */}
      <div
        style={{
          background: "#fff",
          borderBottom: "1px solid #F0F0F0",
          paddingTop: 52,
          paddingLeft: 20,
          paddingRight: 20,
          paddingBottom: 14,
          flexShrink: 0,
        }}
      >
        {/* Title row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <span style={{ fontWeight: 600, fontSize: 17, color: "#121212" }}>Change Background</span>
          <button
            onClick={() => setShowPicker(false)}
            style={{ width: 34, height: 34, borderRadius: "50%", background: "#F4F6FF", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <X size={24} color="#121212" strokeWidth={2} />
          </button>
        </div>

        {/* Reset to default — only visible when a custom bg is active */}
        {background.url && (
          <button
            onClick={() => { setBackground({ url: null }); setShowPicker(false); }}
            style={{ marginBottom: 14, width: "100%", height: 32, background: "transparent", border: "none", cursor: "pointer", fontFamily: "'Montserrat', sans-serif", fontSize: 11, color: "#9EA7B1", fontWeight: 500 }}
          >
            Reset to default background
          </button>
        )}

        {/* Category tabs */}
        <div style={{ display: "flex", gap: 7, overflowX: "auto", paddingBottom: 2, scrollbarWidth: "none" }}>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  flexShrink: 0,
                  padding: "6px 14px",
                  borderRadius: 20,
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: isActive ? 600 : 500,
                  fontSize: 12,
                  background: isActive ? "#4361EE" : "#F4F6FF",
                  color: isActive ? "#fff" : "#10315D",
                  transition: "all 0.15s",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Scrollable image area ── */}
      <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden", padding: 14, scrollbarWidth: "none" }}>
        {activeCategory === "Upload" ? (
          <UploadTab
            selectedUrl={selectedFull}
            uploadedUrl={uploadedUrl}
            onSelectUrl={handleSelectUrl}
            onUploaded={setUploadedUrl}
          />
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
            {photos.map((p) => {
              const isSelected = selectedFull === p.full;
              return (
                <div
                  key={p.id}
                  onClick={() => handleSelectPhoto(p)}
                  style={{
                    borderRadius: 14,
                    overflow: "hidden",
                    position: "relative",
                    cursor: "pointer",
                    border: isSelected ? "3px solid #4361EE" : "3px solid transparent",
                    boxSizing: "border-box",
                    boxShadow: isSelected ? "0 4px 16px rgba(67,97,238,0.35)" : "0 2px 8px rgba(0,0,0,0.1)",
                    transition: "border 0.15s, box-shadow 0.15s",
                  }}
                >
                  <img
                    src={p.thumb}
                    alt=""
                    loading="lazy"
                    style={{ width: "100%", height: 110, objectFit: "cover", display: "block" }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.08)", pointerEvents: "none" }} />
                  {isSelected && (
                    <div
                      style={{
                        position: "absolute",
                        top: 7,
                        right: 7,
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        background: "#4361EE",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 2px 6px rgba(67,97,238,0.5)",
                        border: "2px solid #fff",
                      }}
                    >
                      <Check size={11} color="#fff" strokeWidth={3} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Action buttons ── */}
      <div
        style={{
          padding: "12px 20px 28px",
          background: "#fff",
          borderTop: "1px solid #F0F0F0",
          flexShrink: 0,
        }}
      >
        <button
          onClick={() => selectedFull && setShowConfirm(true)}
          disabled={!selectedFull}
          style={{
            width: "100%",
            height: 50,
            background: selectedFull ? "#4361EE" : "#D0D5DD",
            color: "#fff",
            borderRadius: 14,
            border: "none",
            cursor: selectedFull ? "pointer" : "not-allowed",
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 600,
            fontSize: 15,
            marginBottom: 10,
            boxShadow: selectedFull ? "0 4px 16px rgba(67,97,238,0.35)" : "none",
            transition: "all 0.2s",
          }}
        >
          Continue
        </button>
        <button
          onClick={() => setShowPicker(false)}
          style={{
            width: "100%",
            height: 44,
            background: "transparent",
            color: "#9EA7B1",
            borderRadius: 14,
            border: "1.5px solid #E5E7EB",
            cursor: "pointer",
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 600,
            fontSize: 15,
          }}
        >
          Cancel
        </button>
      </div>

      {/* ── Confirmation screen (step 2) ── */}
      {showConfirm && selectedFull && (
        <ConfirmScreen
          imageUrl={selectedFull}
          onConfirm={handleConfirm}
          onBack={() => setShowConfirm(false)}
        />
      )}
    </div>
  );
}
