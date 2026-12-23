
"use client";

const FIRST_NAME = "ROHAN";
const LAST_NAME = "THAKUR";
const WELCOME = "WELCOME TO MY PORTFOLIO";

export default function MobilePortfolio() {
  const renderAnimatedName = (name: string, startIndex: number) =>
    name.split("").map((char, index) => (
      <span
        key={`${name}-${index}`}
        className="mobile-letter inline-block"
        style={{
          animationDelay: `${(startIndex + index) * 0.2}s`,
        }}
      >
        {char}
      </span>
    ));

  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <section id="home" className="pb-12">
        <div className="relative mx-auto h-[100svh] min-h-[600px] max-h-[900px] w-full overflow-hidden bg-black">
          <video
            className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
            style={{
              transform: "translateX(2.5%) scale(1.06)",
              transformOrigin: "center center",
            }}
            src="/mobile%20video2.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/25" />

          {/* Animated name */}
          <div className="absolute inset-x-5 top-[9%] z-10 text-left">
            <h1 className="flex flex-col text-[clamp(4rem,13vw,6rem)] font-bold leading-[0.98] tracking-tight text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.7)]">
              <span>{renderAnimatedName(FIRST_NAME, 0)}</span>
              <span className="ml-[0.65em]">
                {renderAnimatedName(LAST_NAME, FIRST_NAME.length)}
              </span>
            </h1>
          </div>

          {/* Welcome text */}
          <div className="absolute inset-x-0 top-[29%] z-10 flex justify-center px-3 text-center">
            <p className="whitespace-nowrap text-[10px] font-medium tracking-[0.3em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] sm:text-sm">
              {WELCOME.split("").map((char, index) => (
                <span
                  key={index}
                  className="welcome-letter inline-block"
                  style={{
                    animationDelay: `${2.5 + index * 0.035}s`,
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </p>
          </div>

          {/* Scroll indicator */}
          <a
            href="#about"
            className="absolute right-4 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-3 text-white drop-shadow-lg"
          >
            <span className="text-[10px] font-medium tracking-[0.25em] [writing-mode:vertical-rl]">
              SCROLL DOWN
            </span>
            <span className="animate-scroll text-xl">↓</span>
          </a>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        {/* Introduction */}
        <div
          id="about"
          className="mx-5 mt-8 rounded-2xl border border-zinc-800/70 bg-zinc-950 px-5 py-7 text-center shadow-xl"
        >
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.3em] text-zinc-500">
            A little about me
          </p>

          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Data &amp; Operations Analyst
          </h2>

          <p className="mt-2 text-sm tracking-[0.12em] text-zinc-400">
            Technology Enthusiast
          </p>

          <div className="mx-auto mt-5 h-px w-12 bg-zinc-600" />
        </div>

        {/* Buttons */}
        <div className="mt-7 flex flex-wrap justify-center gap-3 px-4">
          <a
            href="#projects"
            className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
          >
            View Projects
          </a>

          <a
            href="/Thakur_Rohan_Singh_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-zinc-700 px-7 py-3 text-sm text-white transition hover:border-white"
          >
            View Resume
          </a>
        </div>

        {/* Social links */}
        <div className="mt-7 flex justify-center gap-7 text-sm text-zinc-400">
          <a
            href="https://github.com/RohanThakur1927"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/-rohan-thakur?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            LinkedIn
          </a>

          <a
            href="mailto:rohanthakur2332@gmail.com"
            className="transition hover:text-white"
          >
            Email
          </a>
        </div>
      </section>

      <style jsx>{`
        @keyframes letterReveal {
          0% {
            opacity: 0;
            transform: translate3d(0, 35px, 0) scale(0.85);
            filter: blur(8px);
          }

          70% {
            opacity: 1;
            filter: blur(0);
          }

          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
            filter: blur(0);
          }
        }

        .mobile-letter {
          display: inline-block;
          opacity: 0;
          animation: letterReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
          will-change: opacity, transform, filter;
        }

        @keyframes welcomeReveal {
          from {
            opacity: 0;
            transform: translateY(10px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .welcome-letter {
          opacity: 0;
          animation: welcomeReveal 0.45s ease-out forwards;
        }

        @keyframes scrollMotion {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(8px);
          }
        }

        .animate-scroll {
          animation: scrollMotion 1.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .mobile-letter,
          .welcome-letter,
          .animate-scroll {
            animation: none;
            opacity: 1;
            transform: none;
            filter: none;
          }
        }
      `}</style>
    </main>
  );
}
