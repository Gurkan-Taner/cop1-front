"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { categoryColors, missions, type Slot } from "@/data/missions";
import Footer from "@/components/footer";

// ─── helpers ────────────────────────────────────────────────────────────────

function getStorageKey(missionId: string) {
  return `mission_slots_${missionId}`;
}

function loadSlots(missionId: string, baseSlots: Slot[]): Slot[] {
  if (typeof window === "undefined") return baseSlots;
  try {
    const raw = localStorage.getItem(getStorageKey(missionId));
    if (!raw) return baseSlots;
    return JSON.parse(raw) as Slot[];
  } catch {
    return baseSlots;
  }
}

function saveSlots(missionId: string, slots: Slot[]) {
  localStorage.setItem(getStorageKey(missionId), JSON.stringify(slots));
}

// ─── component ──────────────────────────────────────────────────────────────

export default function MissionPage() {
  const params = useParams();
  const id = params?.id as string;

  const mission = missions.find((m) => m.id === id);

  const [slots, setSlots] = useState<Slot[]>([]);
  const [modal, setModal] = useState<{
    open: boolean;
    slotId: string | null;
    mode: "register" | "confirm" | "already";
    name: string;
    error: string;
  }>({ open: false, slotId: null, mode: "register", name: "", error: "" });

  const inputRef = useRef<HTMLInputElement>(null);

  // Load persisted slots on mount
  useEffect(() => {
    if (!mission) return;
    setSlots(loadSlots(mission.id, structuredClone(mission.slots)));
  }, [mission]);

  // Focus input when modal opens
  useEffect(() => {
    if (modal.open && modal.mode === "register") {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [modal.open, modal.mode]);

  if (!mission) {
    return (
      <main className="min-h-screen bg-[#f8f6f1] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#999] mb-4">Mission introuvable.</p>
          <Link
            href="/"
            className="text-[#2a6f6f] text-sm font-medium hover:underline"
          >
            ← Retour aux missions
          </Link>
        </div>
      </main>
    );
  }

  const color = categoryColors[mission.category] ?? "#2a6f6f";
  const totalFilled = slots.reduce((acc, s) => acc + s.volunteers.length, 0);
  const totalMax = slots.reduce((acc, s) => acc + s.maxVolunteers, 0);

  // ── handlers ──

  function openRegister(slotId: string) {
    setModal({ open: true, slotId, mode: "register", name: "", error: "" });
  }

  function closeModal() {
    setModal({
      open: false,
      slotId: null,
      mode: "register",
      name: "",
      error: "",
    });
  }

  function handleRegister() {
    const name = modal.name.trim();
    if (!name) {
      setModal((m) => ({
        ...m,
        error: "Merci de saisir votre prénom et nom.",
      }));
      return;
    }
    if (name.length < 3) {
      setModal((m) => ({
        ...m,
        error: "Le nom doit comporter au moins 3 caractères.",
      }));
      return;
    }

    const slot = slots.find((s) => s.id === modal.slotId);
    if (!slot) return;

    // Already registered on this slot?
    const normalized = name.toLowerCase();
    const alreadyOnSlot = slot.volunteers.some(
      (v) => v.toLowerCase() === normalized,
    );
    if (alreadyOnSlot) {
      setModal((m) => ({ ...m, mode: "already", error: "" }));
      return;
    }

    // Add volunteer
    const updated = slots.map((s) =>
      s.id === modal.slotId ? { ...s, volunteers: [...s.volunteers, name] } : s,
    );
    setSlots(updated);
    saveSlots(mission.id, updated);
    setModal((m) => ({ ...m, mode: "confirm", error: "" }));
  }

  function handleUnregister(slotId: string, volunteerName: string) {
    const updated = slots.map((s) =>
      s.id === slotId
        ? { ...s, volunteers: s.volunteers.filter((v) => v !== volunteerName) }
        : s,
    );
    setSlots(updated);
    saveSlots(mission.id, updated);
  }

  const activeSlot = slots.find((s) => s.id === modal.slotId);

  return (
    <main className="min-h-screen bg-[#f8f6f1]">
      {/* Header */}
      <header className="border-b border-[#e0dbd0] bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="transition-transform group-hover:-translate-x-0.5"
            >
              <path
                d="M10 3L5 8L10 13"
                stroke="#2a6f6f"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-sm font-medium text-[#2a6f6f]">
              Toutes les missions
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-[#2a6f6f] flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 2L10 6H14L11 9L12 13L8 11L4 13L5 9L2 6H6L8 2Z"
                  fill="white"
                />
              </svg>
            </div>
            <span
              className="font-semibold text-[#1a1a1a] tracking-tight"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Cop1
            </span>
          </div>
        </div>
      </header>

      {/* Mission hero */}
      <section className="max-w-5xl mx-auto px-6 pt-12 pb-10">
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span
            className="text-xs font-semibold uppercase tracking-[0.15em] px-3 py-1 rounded-full"
            style={{ color, backgroundColor: `${color}15` }}
          >
            {mission.category}
          </span>
          {mission.urgent && (
            <span className="flex items-center gap-1.5 text-xs font-medium text-rose-500 bg-rose-50 px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
              Mission urgente
            </span>
          )}
        </div>

        <h1
          className="text-4xl md:text-5xl font-bold text-[#1a1a1a] leading-tight mb-5"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          {mission.title}
        </h1>

        <p className="text-[#666] text-base leading-relaxed max-w-2xl mb-8">
          {mission.longDescription}
        </p>

        {/* Meta chips */}
        <div className="flex flex-wrap gap-3 mb-8">
          {[
            {
              icon: (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect
                    x="1"
                    y="2.5"
                    width="12"
                    height="10"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M5 1.5V3.5M9 1.5V3.5M1 6H13"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
              ),
              text: mission.date,
            },
            {
              icon: (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M7 1C5.07 1 3.5 2.57 3.5 4.5C3.5 7.75 7 13 7 13C7 13 10.5 7.75 10.5 4.5C10.5 2.57 8.93 1 7 1Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <circle cx="7" cy="4.5" r="1.2" fill="currentColor" />
                </svg>
              ),
              text: mission.location,
            },
            {
              icon: (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle
                    cx="7"
                    cy="5"
                    r="2.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M2 12C2 9.79 4.24 8 7 8C9.76 8 12 9.79 12 12"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
              ),
              text: mission.address,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-sm text-[#555] bg-white border border-[#e8e4dc] rounded-full px-4 py-1.5"
            >
              <span className="text-[#999]">{item.icon}</span>
              {item.text}
            </div>
          ))}
        </div>

        {/* Global progress */}
        <div className="bg-white border border-[#e8e4dc] rounded-2xl p-5 max-w-sm">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-[#888]">Bénévoles inscrits au total</span>
            <span className="font-semibold text-[#1a1a1a]">
              {totalFilled} / {totalMax}
            </span>
          </div>
          <div className="h-2 bg-[#f0ede8] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${totalMax > 0 ? (totalFilled / totalMax) * 100 : 0}%`,
                backgroundColor: color,
              }}
            />
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="border-t border-[#e8e4dc]" />
      </div>

      {/* Slots */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2
          className="text-2xl font-bold text-[#1a1a1a] mb-8"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          Créneaux disponibles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {slots.map((slot) => {
            const isFull = slot.volunteers.length >= slot.maxVolunteers;
            const pct = Math.round(
              (slot.volunteers.length / slot.maxVolunteers) * 100,
            );
            const remaining = slot.maxVolunteers - slot.volunteers.length;

            return (
              <div
                key={slot.id}
                className={`bg-white border rounded-2xl overflow-hidden transition-all duration-200 ${
                  isFull
                    ? "border-[#e8e4dc] opacity-70"
                    : "border-[#e8e4dc] hover:border-[#c8c4bc] hover:shadow-md hover:shadow-black/4"
                }`}
              >
                {/* Slot header */}
                <div className="p-5 border-b border-[#f0ede8]">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <p className="font-semibold text-[#1a1a1a] text-base">
                        {slot.date}
                      </p>
                      <p className="text-sm text-[#888] mt-0.5">
                        {slot.timeStart} – {slot.timeEnd}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ${
                        isFull
                          ? "bg-[#f5f5f5] text-[#999]"
                          : remaining <= 2
                            ? "bg-amber-50 text-amber-600"
                            : "text-white"
                      }`}
                      style={
                        !isFull && remaining > 2
                          ? { backgroundColor: `${color}20`, color }
                          : {}
                      }
                    >
                      {isFull
                        ? "Complet"
                        : `${remaining} place${remaining > 1 ? "s" : ""}`}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="h-1.5 bg-[#f0ede8] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: isFull
                          ? "#ccc"
                          : pct >= 80
                            ? "#e8a020"
                            : color,
                      }}
                    />
                  </div>
                </div>

                {/* Volunteers list */}
                <div className="px-5 py-4">
                  {slot.volunteers.length === 0 ? (
                    <p className="text-sm text-[#bbb] italic">
                      Aucun bénévole inscrit pour l'instant.
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {slot.volunteers.map((v) => (
                        <div
                          key={v}
                          className="group flex items-center gap-1.5 bg-[#f8f6f1] border border-[#e8e4dc] rounded-full px-3 py-1"
                        >
                          <div
                            className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                            style={{ backgroundColor: color }}
                          >
                            {v.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-xs text-[#555]">{v}</span>
                          <button
                            onClick={() => handleUnregister(slot.id, v)}
                            className="ml-0.5 text-[#ccc] hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100"
                            title="Se désinscrire"
                          >
                            <svg
                              width="10"
                              height="10"
                              viewBox="0 0 10 10"
                              fill="none"
                            >
                              <path
                                d="M2 2L8 8M8 2L2 8"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* CTA */}
                <div className="px-5 pb-5">
                  <button
                    disabled={isFull}
                    onClick={() => openRegister(slot.id)}
                    className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                      isFull
                        ? "bg-[#f0ede8] text-[#bbb] cursor-not-allowed"
                        : "text-white hover:opacity-90 active:scale-[0.98]"
                    }`}
                    style={!isFull ? { backgroundColor: color } : {}}
                  >
                    {isFull ? "Créneau complet" : "S'inscrire sur ce créneau"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* ── Modal ── */}
      {modal.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            backgroundColor: "rgba(0,0,0,0.35)",
            backdropFilter: "blur(4px)",
          }}
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            {/* Modal: register */}
            {modal.mode === "register" && (
              <>
                <div className="p-6 border-b border-[#f0ede8]">
                  <h3
                    className="text-xl font-bold text-[#1a1a1a] mb-1"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    S'inscrire sur ce créneau
                  </h3>
                  {activeSlot && (
                    <p className="text-sm text-[#888]">
                      {activeSlot.date} · {activeSlot.timeStart}–
                      {activeSlot.timeEnd}
                    </p>
                  )}
                </div>
                <div className="p-6">
                  <label className="block text-sm font-medium text-[#444] mb-2">
                    Votre prénom et nom
                  </label>
                  <input
                    ref={inputRef}
                    type="text"
                    value={modal.name}
                    onChange={(e) =>
                      setModal((m) => ({
                        ...m,
                        name: e.target.value,
                        error: "",
                      }))
                    }
                    onKeyDown={(e) => e.key === "Enter" && handleRegister()}
                    placeholder="Ex : Marie Dupont"
                    className="w-full border border-[#e0dbd0] rounded-xl px-4 py-3 text-sm text-[#1a1a1a] placeholder-[#bbb] focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                    style={{ "--tw-ring-color": color } as React.CSSProperties}
                  />
                  {modal.error && (
                    <p className="text-xs text-rose-500 mt-2">{modal.error}</p>
                  )}
                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={closeModal}
                      className="flex-1 py-2.5 rounded-xl text-sm font-medium text-[#888] bg-[#f8f6f1] hover:bg-[#f0ede8] transition-colors"
                    >
                      Annuler
                    </button>
                    <button
                      onClick={handleRegister}
                      className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
                      style={{ backgroundColor: color }}
                    >
                      Confirmer l'inscription
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Modal: success */}
            {modal.mode === "confirm" && (
              <div className="p-8 text-center">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ backgroundColor: `${color}15` }}
                >
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path
                      d="M6 14L11 19L22 9"
                      stroke={color}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3
                  className="text-xl font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  Inscription confirmée !
                </h3>
                <p className="text-sm text-[#888] mb-6">
                  <strong className="text-[#555]">{modal.name}</strong> est
                  inscrit·e sur le créneau{" "}
                  <strong className="text-[#555]">
                    {activeSlot?.date}, {activeSlot?.timeStart}–
                    {activeSlot?.timeEnd}
                  </strong>
                  .
                </p>
                <button
                  onClick={closeModal}
                  className="w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: color }}
                >
                  Fermer
                </button>
              </div>
            )}

            {/* Modal: already registered */}
            {modal.mode === "already" && (
              <div className="p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center mx-auto mb-5">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path
                      d="M14 9V15M14 19H14.01"
                      stroke="#e8a020"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="14"
                      cy="14"
                      r="12"
                      stroke="#e8a020"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <h3
                  className="text-xl font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  Déjà inscrit·e
                </h3>
                <p className="text-sm text-[#888] mb-6">
                  <strong className="text-[#555]">{modal.name}</strong> est déjà
                  inscrit·e sur ce créneau.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() =>
                      setModal((m) => ({
                        ...m,
                        mode: "register",
                        name: "",
                        error: "",
                      }))
                    }
                    className="flex-1 py-2.5 rounded-xl text-sm font-medium text-[#888] bg-[#f8f6f1] hover:bg-[#f0ede8] transition-colors"
                  >
                    Changer de nom
                  </button>
                  <button
                    onClick={closeModal}
                    className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                    style={{ backgroundColor: color }}
                  >
                    Fermer
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
