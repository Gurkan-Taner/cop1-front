"use client";

import Footer from "@/components/footer";
import Header from "@/components/header";
import Link from "next/link";
import { useState } from "react";

const missions = [
  {
    id: "1",
    title: "Distribution alimentaire",
    category: "Aide sociale",
    description:
      "Participation à la distribution hebdomadaire de colis alimentaires auprès des familles en difficulté. Une mission de terrain essentielle au cœur de notre action.",
    slots: 3,
    totalSlots: 10,
    date: "Chaque samedi",
    location: "Centre-ville",
    urgent: true,
  },
  {
    id: "2",
    title: "Accompagnement scolaire",
    category: "Éducation",
    description:
      "Soutien scolaire pour les enfants de 6 à 16 ans. Aide aux devoirs, révisions et méthodologie de travail dans une ambiance bienveillante.",
    slots: 7,
    totalSlots: 10,
    date: "Mardi & jeudi soir",
    location: "Salle polyvalente",
    urgent: false,
  },
  {
    id: "3",
    title: "Maraude nocturne",
    category: "Sans-abri",
    description:
      "Aller à la rencontre des personnes sans abri pour leur apporter repas chauds, boissons et liens vers les structures d'hébergement d'urgence.",
    slots: 2,
    totalSlots: 10,
    date: "Vendredis soir",
    location: "Hypercentre",
    urgent: true,
  },
  {
    id: "4",
    title: "Animation événement sportif",
    category: "Sport & loisirs",
    description:
      "Organisation et animation d'une journée sportive intergénérationnelle. Arbitrage, logistique et accueil des participants de tous horizons.",
    slots: 9,
    totalSlots: 10,
    date: "15 juin 2025",
    location: "Complexe sportif",
    urgent: false,
  },
  {
    id: "5",
    title: "Collecte de vêtements",
    category: "Solidarité",
    description:
      "Tri et conditionnement des vêtements collectés lors de la grande campagne de dons. Un travail d'équipe simple et efficace, ouvert à tous.",
    slots: 5,
    totalSlots: 10,
    date: "Week-end du 22 juin",
    location: "Entrepôt associatif",
    urgent: false,
  },
  {
    id: "6",
    title: "Visite aux personnes âgées",
    category: "Lien social",
    description:
      "Visites régulières à des personnes isolées en EHPAD et à domicile. Partage, écoute et présence humaine pour rompre la solitude.",
    slots: 4,
    totalSlots: 10,
    date: "Tous les mercredis",
    location: "Plusieurs sites",
    urgent: false,
  },
];

const categoryColors: Record<string, string> = {
  "Aide sociale": "#2a6f6f",
  Éducation: "#4a6fa5",
  "Sans-abri": "#7a4f6d",
  "Sport & loisirs": "#5a8a3c",
  Solidarité: "#b05a2a",
  "Lien social": "#6a5acd",
};

export default function HomePage() {
  const [filter, setFilter] = useState<string>("Toutes");
  const categories = [
    "Toutes",
    ...Array.from(new Set(missions.map((m) => m.category))),
  ];
  const filtered =
    filter === "Toutes"
      ? missions
      : missions.filter((m) => m.category === filter);

  return (
    <main className="min-h-screen bg-[#f8f6f1]">
      <Header />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2a6f6f] mb-3">
              Espace bénévoles
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold text-[#1a1a1a] leading-tight"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Nos missions
              <br />
              <span className="text-[#2a6f6f]">du moment</span>
            </h1>
          </div>
          <p className="text-[#888] text-sm max-w-xs leading-relaxed">
            Inscrivez-vous sur les créneaux disponibles. Chaque présence compte.
          </p>
        </div>

        {/* Stats bar */}
        <div className="mt-10 grid grid-cols-3 gap-4 md:gap-8 max-w-lg">
          {[
            { value: missions.length, label: "missions actives" },
            {
              value: missions.filter((m) => m.urgent).length,
              label: "urgentes",
            },
            {
              value: missions.reduce(
                (acc, m) => acc + (m.totalSlots - m.slots),
                0,
              ),
              label: "bénévoles inscrits",
            },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                className="text-3xl font-bold text-[#1a1a1a]"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-[#999] mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-6xl mx-auto px-6 pb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                filter === cat
                  ? "bg-[#2a6f6f] text-white border-[#2a6f6f]"
                  : "bg-white text-[#555] border-[#e0dbd0] hover:border-[#2a6f6f] hover:text-[#2a6f6f]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Mission grid */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((mission, i) => {
            const filled = mission.totalSlots - mission.slots;
            const pct = Math.round((filled / mission.totalSlots) * 100);
            const color = categoryColors[mission.category] ?? "#2a6f6f";
            const isFull = mission.slots === 0;

            return (
              <Link
                key={mission.id}
                href={`/missions/${mission.id}`}
                className="group block"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <article
                  className={`relative bg-white border border-[#e8e4dc] rounded-2xl p-6 h-full flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 ${
                    isFull ? "opacity-60" : ""
                  }`}
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-4">
                    <span
                      className="text-xs font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full"
                      style={{ color, backgroundColor: `${color}15` }}
                    >
                      {mission.category}
                    </span>
                    {mission.urgent && !isFull && (
                      <span className="flex items-center gap-1 text-xs font-medium text-rose-500 bg-rose-50 px-2.5 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                        Urgent
                      </span>
                    )}
                    {isFull && (
                      <span className="text-xs font-medium text-[#999] bg-[#f5f5f5] px-2.5 py-1 rounded-full">
                        Complet
                      </span>
                    )}
                  </div>

                  {/* Title & description */}
                  <h2
                    className="text-xl font-bold text-[#1a1a1a] mb-2 leading-snug group-hover:text-[#2a6f6f] transition-colors"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    {mission.title}
                  </h2>
                  <p className="text-sm text-[#777] leading-relaxed flex-1 mb-5">
                    {mission.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-[#999] mb-5">
                    <span className="flex items-center gap-1.5">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <rect
                          x="1"
                          y="2"
                          width="10"
                          height="9"
                          rx="1.5"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M4 1V3M8 1V3M1 5H11"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                        />
                      </svg>
                      {mission.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path
                          d="M6 1C4.34 1 3 2.34 3 4C3 6.5 6 11 6 11C6 11 9 6.5 9 4C9 2.34 7.66 1 6 1Z"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <circle cx="6" cy="4" r="1" fill="currentColor" />
                      </svg>
                      {mission.location}
                    </span>
                  </div>

                  {/* Progress */}
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs text-[#aaa]">
                        Places occupées
                      </span>
                      <span className="text-xs font-semibold text-[#555]">
                        {filled}/{mission.totalSlots}
                      </span>
                    </div>
                    <div className="h-1.5 bg-[#f0ede8] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: pct >= 80 ? "#e8a020" : color,
                        }}
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: mission.slots === 0 ? "#999" : color }}
                      >
                        {mission.slots === 0
                          ? "Plus de places disponibles"
                          : `${mission.slots} place${mission.slots > 1 ? "s" : ""} disponible${mission.slots > 1 ? "s" : ""}`}
                      </span>
                      {!isFull && (
                        <span
                          className="text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all"
                          style={{ color }}
                        >
                          S'inscrire
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                          >
                            <path
                              d="M2 6H10M7 3L10 6L7 9"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </section>

      <Footer />
    </main>
  );
}
