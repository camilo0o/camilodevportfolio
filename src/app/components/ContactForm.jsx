"use client";

import { useState } from "react";

export default function ContactForm({ email }) {
  const [status, setStatus] = useState({ message: "", error: false });
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSending(true);
    setStatus({ message: "", error: false });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        setStatus({
          message:
            result.message ||
            "No se pudo enviar el mensaje. Intentalo nuevamente.",
          error: true,
        });
        return;
      }

      form.reset();
      setStatus({
        message: "¡Mensaje enviado! Gracias por contactarme.",
        error: false,
      });
    } catch {
      setStatus({
        message:
          "No se pudo conectar para enviar el mensaje. Revisá tu conexión e intentá nuevamente.",
        error: true,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/5 p-7 lg:col-span-3"
    >
      <h2 className="text-xl font-semibold text-white">Enviame un mensaje</h2>
      <div className="mt-6 grid gap-5">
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
          <span className="mt-2 block text-xs text-gray-500">
            Se usará como correo de respuesta; no se incluirá en el mensaje.
          </span>
        </label>
        <label className="text-sm text-gray-300">
          Asunto
          <input
            name="subject"
            required
            maxLength={150}
            className="mt-2 w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-emerald-400"
          />
        </label>
        <label className="text-sm text-gray-300">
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
        disabled={sending}
        className="mt-5 rounded-xl bg-emerald-500 px-6 py-3 font-medium text-black transition hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? "Enviando..." : "Enviar mensaje"}
      </button>
      <p
        aria-live="polite"
        className={`mt-4 text-sm ${status.error ? "text-red-300" : "text-gray-400"}`}
      >
        {status.message ||
          `El mensaje se enviará desde la cuenta de contacto configurada. Al responder, podrás escribir al correo que ingreses. Destinatario: ${email}.`}
      </p>
    </form>
  );
}
