function Glow() {
  return (
    <>
      <div className="absolute left-1/2 top-[-250px] h-[750px] w-[750px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[140px]" />

      <div className="absolute -left-40 top-60 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-[120px]" />

      <div className="absolute -right-40 top-60 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
    </>
  );
}

export default Glow;