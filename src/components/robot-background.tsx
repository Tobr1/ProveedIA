export function RobotBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(13,109,253,0.016)_1px,transparent_1px),linear-gradient(90deg,rgba(13,109,253,0.016)_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="absolute right-[-8rem] top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[var(--municipal-blue)]/[0.06] blur-3xl" />
      <div className="absolute bottom-[-14rem] left-[22%] h-[30rem] w-[30rem] rounded-full bg-[var(--municipal-sky)]/[0.05] blur-3xl" />
    </div>
  );
}
