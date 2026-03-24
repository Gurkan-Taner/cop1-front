export default function Header() {
  return (
    <header className="border-b border-[#e0dbd0] bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#2a6f6f] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 2L10 6H14L11 9L12 13L8 11L4 13L5 9L2 6H6L8 2Z"
                fill="white"
              />
            </svg>
          </div>
          <span
            className="font-semibold text-[#1a1a1a] tracking-tight text-lg"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Cop1
          </span>
        </div>
        <nav className="hidden md:flex gap-6 text-sm text-[#666] font-medium">
          <span className="text-[#2a6f6f] border-b border-[#2a6f6f] pb-0.5">
            Missions
          </span>
          <a href="#" className="hover:text-[#1a1a1a] transition-colors">
            Mon planning
          </a>
          <a href="#" className="hover:text-[#1a1a1a] transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
