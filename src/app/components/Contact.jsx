import { CONTACT } from "../data/portfolioData";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section
      id="contacto"
      className="mx-auto max-w-6xl px-6 py-16 md:px-12 md:py-20"
    >
      <p className="font-mono text-sm text-emerald-400">{"// contacto"}</p>
      <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">
        Hablemos
      </h1>
      <p className="mt-3 max-w-2xl text-gray-400">
        ¿Tenés una propuesta, una consulta o querés conversar sobre un proyecto?
        Enviame un mensaje.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-7 lg:col-span-2">
          <h2 className="text-xl font-semibold text-white">
            También podés encontrarme en
          </h2>
          <ul className="mt-6 space-y-4 text-sm text-gray-300">
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="break-all transition hover:text-emerald-400"
              >
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                className="transition hover:text-emerald-400"
              >
                {CONTACT.phone}
              </a>
            </li>
            <li className="text-gray-400">{CONTACT.location}</li>
            <li>
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-emerald-400"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-emerald-400"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <ContactForm email={CONTACT.email} />
      </div>
    </section>
  );
}
