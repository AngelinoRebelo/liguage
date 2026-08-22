export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#05060b]" />
      <div className="orb absolute -left-24 top-[-8rem] h-[28rem] w-[28rem] rounded-full bg-[#164e63]/55" />
      <div
        className="orb absolute right-[-8rem] top-24 h-[32rem] w-[32rem] rounded-full bg-[#312e81]/60"
        style={{ animationDelay: "-4s" }}
      />
      <div className="orb absolute bottom-[-10rem] left-1/3 h-[26rem] w-[26rem] rounded-full bg-[#701a75]/35" />
      <div className="grid-bg absolute inset-0 opacity-80" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/40 to-transparent" />
      <div className="scanline absolute inset-x-0 h-32 opacity-40" />
    </div>
  );
}
