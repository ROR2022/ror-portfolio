"use client";
import React, { useState } from "react";
//import { PhotoIcon, UserCircleIcon } from '@heroicons/react/24/solid'

const Contacto = () => {
  const [email, setEmail] = useState("");
  const [comments, setComments] = useState("");

  // Función para manejar el envío del formulario
  const handleSubmit = (e: any) => {
    e.preventDefault();
    //console.log(email, comments);
    // Construcción del mensaje de WhatsApp
    const whatsappMessage = `Email: ${email}%0AComentarios:%0A${encodeURIComponent(
      comments
    )}`;

    // Número de WhatsApp en formato internacional
    const phoneNumber = "527777937484";

    // Construcción del enlace de WhatsApp
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

    // Redirección a WhatsApp
    window.open(whatsappURL, "_blank");
    setEmail("");
    setComments("");
  };

  const handleChanges = (e: any) => {
    const { name, value } = e.target;

    if (name === "email") {
      setEmail(value);
    } else {
      setComments(value);
    }
  };

  return (
    <form
      style={{ width: "80vw" }}
      className="ms-auto me-auto my-5 max-w-xl"
      onSubmit={handleSubmit}
    >
      <div className="glass-card p-6 md:p-8">
        <div>
          <h2 className="font-display text-3xl text-center gradient-text font-bold mb-8">
            Contáctame
          </h2>

          <div className="grid grid-cols-1 gap-y-4">
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium leading-6 text-zinc-300"
              >
                Email
              </label>
              <div className="mt-2">
                <input
                  name="email"
                  type="email"
                  value={email}
                  onChange={handleChanges}
                  placeholder="tu@email.com"
                  autoComplete="email"
                  className="block w-full rounded-lg bg-white/5 border border-white/10 py-2 px-3 text-white placeholder:text-zinc-500 focus:border-indigo-400 focus:ring-0 sm:text-sm"
                />
              </div>
            </div>
          </div>
          <div className="mt-5">
            <label
              htmlFor="about"
              className="block text-sm font-medium leading-6 text-zinc-300"
            >
              Comentarios
            </label>
            <div className="mt-2">
              <textarea
                id="about"
                name="about"
                onChange={handleChanges}
                value={comments}
                rows={4}
                className="block w-full rounded-lg bg-white/5 border border-white/10 py-2 px-3 text-white placeholder:text-zinc-500 focus:border-indigo-400 focus:ring-0 sm:text-sm"
              />
            </div>
            <p className="mt-2 text-xs text-zinc-500">
              Escribe un par de comentarios.
            </p>
          </div>
        </div>
        <div className="flex items-center justify-end gap-x-6 mt-6">
          <button
            type="submit"
            disabled={email === "" || comments === ""}
            className="rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
          >
            Enviar
          </button>
        </div>
      </div>
    </form>
  );
};

export default Contacto;
