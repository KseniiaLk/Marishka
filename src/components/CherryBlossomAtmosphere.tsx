"use client";

const PETALS = [
  { left: "6%", delay: "0s", duration: "14s", size: 10, drift: "18px" },
  { left: "14%", delay: "2.1s", duration: "16s", size: 8, drift: "-22px" },
  { left: "22%", delay: "5.4s", duration: "13s", size: 12, drift: "28px" },
  { left: "31%", delay: "1.2s", duration: "18s", size: 9, drift: "-16px" },
  { left: "39%", delay: "7s", duration: "15s", size: 11, drift: "24px" },
  { left: "48%", delay: "3.3s", duration: "17s", size: 7, drift: "-20px" },
  { left: "56%", delay: "8.6s", duration: "14s", size: 13, drift: "14px" },
  { left: "64%", delay: "0.8s", duration: "19s", size: 8, drift: "-26px" },
  { left: "72%", delay: "4.5s", duration: "16s", size: 10, drift: "20px" },
  { left: "81%", delay: "6.2s", duration: "13s", size: 9, drift: "-12px" },
  { left: "88%", delay: "2.8s", duration: "18s", size: 12, drift: "22px" },
  { left: "94%", delay: "9.1s", duration: "15s", size: 7, drift: "-18px" },
];

export function CherryBlossomAtmosphere() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute -top-24 left-1/2 h-[28rem] w-[70rem] -translate-x-1/2 rounded-full bg-[#c45c86]/25 blur-3xl" />
      <div className="absolute top-[20%] -left-24 h-72 w-72 rounded-full bg-[#6b3a7a]/20 blur-3xl" />
      <div className="absolute top-[40%] -right-16 h-80 w-80 rounded-full bg-[#ff9ec4]/20 blur-3xl" />
      {PETALS.map((petal, index) => (
        <span
          key={index}
          className="blossom-petal absolute top-[-8%] rounded-[70%_10%_70%_10%] bg-gradient-to-br from-[#ffd6e8] via-[#f4a3c0] to-[#e56b9a] opacity-80 shadow-[0_0_8px_rgba(255,182,193,0.45)]"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 0.72,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            ["--drift" as string]: petal.drift,
          }}
        />
      ))}
    </div>
  );
}
