import Image from "next/image";
import { CONTACT } from "../data/portfolioData";
import ContactForm from "./ContactForm";

const CONTACT_METHODS = [
  {
    label: "Correo",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    icon: "mail",
  },
  {
    label: "Teléfono",
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
    icon: "phone",
  },
  {
    label: "Ubicación",
    value: CONTACT.location,
    icon: "location",
  },
];

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: CONTACT.github,
    icon: "/simple-icons--github.svg",
  },
  {
    label: "LinkedIn",
    href: CONTACT.linkedin,
    icon: "/simple-icons--linkedin.svg",
  },
];

function ContactIcon({ name }) {
  const paths = {
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.94a16 16 0 0 0 6 6l1.31-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      {paths[name]}
    </svg>
  );
}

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

      <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-5">
        <aside className="card-surface relative p-6 sm:p-7 lg:col-span-2">
          <div
            aria-hidden="true"
            className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-emerald-400/10 blur-3xl"
          />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">
              Contacto directo
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              Mis canales de contacto
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              Elegí el medio que te resulte más cómodo para escribirme.
            </p>

            <ul className="mt-7 space-y-3">
              {CONTACT_METHODS.map((method) => {
                const content = (
                  <span className="break-all text-sm text-gray-200 transition-colors group-hover:text-emerald-300">
                    {method.value}
                  </span>
                );

                return (
                  <li key={method.label}>
                    <div className="group flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-black/20 p-3 transition-colors hover:border-emerald-400/20 hover:bg-white/[0.04]">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-300/15 bg-emerald-300/[0.08] text-emerald-300">
                        <ContactIcon name={method.icon} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium uppercase tracking-wide text-gray-500">
                          {method.label}
                        </span>
                        {method.href ? (
                          <a
                            href={method.href}
                            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                          >
                            {content}
                          </a>
                        ) : (
                          content
                        )}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7 border-t border-white/10 pt-5">
              <p className="mb-3 text-xs font-medium uppercase tracking-wide text-gray-500">
                Perfiles profesionales
              </p>
              <div className="grid grid-cols-2 gap-3">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-sm font-medium text-gray-200 transition hover:border-emerald-400/40 hover:bg-emerald-400/[0.07] hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                  >
                    <Image
                      src={link.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="opacity-80"
                    />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <ContactForm email={CONTACT.email} />
      </div>
    </section>
  );
}
