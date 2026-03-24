export default function Footer() {
  return (
    <footer className="border-t border-[#e0dbd0] bg-white">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <span className="text-sm text-[#aaa]">
          Cop1 — Espace de gestion des missions
        </span>
        <span className="text-xs text-[#ccc]">
          {new Date().getFullYear()} · Tous droits réservés
        </span>
      </div>
    </footer>
  );
}
