
import FadeIn from "./FadeIn";

export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-8 pt-24 py-4"
    >
      <FadeIn>
        <div
          className="
            relative
            overflow-hidden
            border
            border-zinc-800
            rounded-[40px]
            p-8
            md:p-12
            lg:p-16
            bg-zinc-900/20
            backdrop-blur-sm
          "
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />

          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full" />

          <div className="relative z-10">

            <p className="text-zinc-500 uppercase tracking-[0.3em] mb-6 px-2">
              Contact
            </p>

            {/* Contact hero image */}
            <div className="w-full overflow-hidden rounded-2xl">
              <img
                src="/Below%20img.png"
                alt="Let's build something great - Rohan Thakur"
                className="block w-full h-auto object-contain"
              />
            </div>

            {/* Existing description */}
            <p className="text-zinc-400 text-lg md:text-xl max-w-3xl mt-10 leading-9">
              I'm open to Data Science, Enterprise Automation,
              Backend Development and Software Engineering & Project management opportunities.
              Whether it's a project, collaboration or career opportunity,
              I'd love to connect.
            </p>

            {/* Existing buttons */}
            <div className="flex flex-wrap gap-4 mt-14">

              <a
                href="mailto:rohanthakur2332@gmail.com"
                className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition"
              >
                Email Me
              </a>

              <a
                href="https://github.com/RohanThakur1927"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full border border-zinc-700 hover:border-white hover:-translate-y-1 transition-all"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/-rohan-thakur/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full border border-zinc-700 hover:border-white hover:-translate-y-1 transition-all"
              >
                LinkedIn
              </a>

            </div>

          </div>
        </div>
      </FadeIn>
    </section>
  );
}
