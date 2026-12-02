"use client";

import { useState } from "react";

export default function ContactForm({ email }) {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name").toString().trim();
    const senderEmail = formData.get("email").toString().trim();
    const subject = formData.get("subject").toString().trim();
    const message = formData.get("message").toString().trim();
    const body = `Nombre: ${name}\nCorreo: ${senderEmail}\n\n${message}`;
    const mailto = `mailto:${email}?subject=${encodeURIComponent(
      subject || "Contacto desde el portfolio",
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setStatus(
      "Se abrió tu aplicación de correo con el mensaje preparado. Revisalo y envialo desde allí.",
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/5 p-7 lg:col-span-3"
    >
      <h2 className="text-xl font-semibold text-white">Enviame un mensaje</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm text-gray-300">
          Nombre
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            className="mt-2 w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-emerald-400"
          />
        </label>
        <label className="text-sm text-gray-300">
          Tu correo
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className="mt-2 w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-emerald-400"
          />
        </label>
        <label className="text-sm text-gray-300 sm:col-span-2">
          Asunto
          <input
            name="subject"
            maxLength={150}
            className="mt-2 w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-emerald-400"
          />
        </label>
        <label className="text-sm text-gray-300 sm:col-span-2">
          Mensaje
          <textarea
            name="message"
            required
            rows={5}
            maxLength={5000}
            className="mt-2 w-full resize-y rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-emerald-400"
          />
        </label>
      </div>
      <button
        type="submit"
        className="mt-5 rounded-xl bg-emerald-500 px-6 py-3 font-medium text-black transition hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
      >
        Preparar correo
      </button>
      <p aria-live="polite" className="mt-4 text-sm text-gray-400">
        {status || `El mensaje se preparará para ${email} en tu aplicación de correo.`}
      </p>
    </form>
  );
}
