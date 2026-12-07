import Image from "next/image";
import { INTERNSHIP } from "../data/portfolioData";

export default function Internship() {
  return (
    <section
      id="pasantia"
      className="scroll-mt-20 mx-auto max-w-6xl px-6 py-20 md:px-12"
    >
      <p className="font-mono text-sm text-amber-400">{"// pasantía"}</p>
      <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">
        Experiencia laboral
      </h2>

      <div className="card-surface mt-10 p-8 md:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-medium text-amber-300">
              Pasantía
            </span>
            <h3 className="mt-4 text-2xl font-semibold text-white">
              {INTERNSHIP.role}
            </h3>
            <p className="mt-1 text-sm text-gray-400">{INTERNSHIP.org}</p>
          </div>

          <div
            aria-label="Instituciones de la pasantía"
            className="flex flex-wrap items-center gap-4 sm:shrink-0"
            role="group"
          >
            <Image
              src="/fagro-logo.png"
              alt="Facultad de Agronomía"
              width={300}
              height={73}
              className="h-auto w-32 sm:w-36"
            />
            <span
              aria-hidden="true"
              className="hidden h-10 w-px bg-white/15 sm:block"
            />
            <div className="flex items-center gap-2">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white p-1.5">
                <Image
                  src="/udelar-logo.svg"
                  alt="Escudo de la Universidad de la República"
                  width={53}
                  height={60}
                  className="h-9 w-auto"
                />
              </span>
              <span className="max-w-24 text-xs leading-tight text-gray-300">
                Universidad de la República
              </span>
            </div>
          </div>
        </div>

        <ul className="mt-6 space-y-3">
          {INTERNSHIP.points.map((point) => (
            <li key={point} className="flex gap-3 text-sm text-gray-300">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {INTERNSHIP.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-black/40 px-3 py-1 text-xs text-amber-200 ring-1 ring-amber-400/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}