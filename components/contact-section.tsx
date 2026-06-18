"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { SectionHeading } from "./section-heading";
import { contactInfoCards } from "@/lib/data";

export function ContactSection({
  playTone,
  setLiveMessage
}: {
  playTone: (tone: "hover" | "open" | "success") => void;
  setLiveMessage: (message: string) => void;
}) {
  const [contactStatus, setContactStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [contactMessage, setContactMessage] = useState("");
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactStatus("submitting");
    setContactMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(contactForm)
      });

      const payload = (await response.json()) as {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        throw new Error(payload.error ?? "Request failed.");
      }

      setContactStatus("success");
      setContactForm({
        name: "",
        email: "",
        message: ""
      });
      setContactMessage(
        payload.message ?? "Message accepted. I will get back to you soon."
      );
      setLiveMessage("Contact message accepted.");
      playTone("success");
    } catch (error) {
      setContactStatus("error");
      setContactMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
      setLiveMessage("Contact message failed.");
    }
  };

  return (
    <section className="section-gap section-shell" id="contact">
      <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
        <SectionHeading
          description="Reach out for AI/ML, computer vision, backend engineering, internship, or full-time opportunities."
          eyebrow="Contact Channel"
          label="Contact / Handshake"
          title="Bring the next brief. I will bring the build energy."
        />

        <div className="grid gap-5 xl:grid-cols-[1fr_310px]">
          <div className="glass-panel panel-outline signal-panel p-5 sm:p-6">
            <div className="relative z-[1]">
              <AnimatePresence mode="wait">
                {contactStatus === "success" ? (
                  <motion.div
                    animate={{ opacity: 1, x: 0 }}
                    className="grid min-h-[430px] place-items-center rounded-md border border-success/30 bg-success/10 p-8 text-center"
                    exit={{ opacity: 0, x: -18 }}
                    initial={{ opacity: 0, x: 18 }}
                    key="success"
                  >
                    <div>
                      <div className="mx-auto inline-flex rounded-md border border-success/30 bg-success/10 p-4 text-success">
                        <Send className="h-6 w-6" />
                      </div>
                      <h3 className="headline mt-6 text-3xl font-semibold text-text">
                        Signal received
                      </h3>
                      <p className="mt-4 max-w-md text-sm leading-7 text-text/75">
                        {contactMessage}
                      </p>
                      <button
                        className="focus-ring mt-8 rounded-md themed-btn px-5 py-3 text-sm text-text transition"
                        onClick={() => setContactStatus("idle")}
                        type="button"
                      >
                        Send another message
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    animate={{ opacity: 1, x: 0 }}
                    className="grid gap-5"
                    exit={{ opacity: 0, x: -18 }}
                    initial={{ opacity: 0, x: 18 }}
                    key="form"
                    onSubmit={handleContactSubmit}
                  >
                    {[
                      {
                        key: "name",
                        label: "Name",
                        type: "text",
                        value: contactForm.name
                      },
                      {
                        key: "email",
                        label: "Email",
                        type: "email",
                        value: contactForm.email
                      }
                    ].map((field) => (
                      <label className="grid gap-3" key={field.key}>
                        <span className="text-xs uppercase tracking-[0.24em] text-dim">
                          {field.label}
                        </span>
                        <input
                          className="focus-ring rounded-none border-0 border-b bg-transparent px-1 py-3 text-base text-text placeholder:text-dim/60"
                          data-cursor="Type"
                          onChange={(event) =>
                            setContactForm((current) => ({
                              ...current,
                              [field.key]: event.target.value
                            }))
                          }
                          placeholder={`Enter your ${field.label.toLowerCase()}`}
                          required
                          style={{ borderColor: "var(--card-border)" }}
                          type={field.type}
                          value={field.value}
                        />
                      </label>
                    ))}

                    <label className="grid gap-3">
                      <span className="text-xs uppercase tracking-[0.24em] text-dim">
                        Message
                      </span>
                      <textarea
                        className="focus-ring min-h-[170px] rounded-md themed-inset px-5 py-4 text-base text-text placeholder:text-dim/60"
                        data-cursor="Type"
                        onChange={(event) =>
                          setContactForm((current) => ({
                            ...current,
                            message: event.target.value
                          }))
                        }
                        placeholder="Tell me what you are building, where you need help, or what caught your eye."
                        required
                        value={contactForm.message}
                      />
                    </label>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5" style={{ borderColor: "var(--card-border)" }}>
                      <p className="max-w-md text-sm leading-6 text-dim">
                        Your message will be delivered directly to my inbox. I typically respond within 24 hours.
                      </p>
                      <button
                        className="focus-ring inline-flex items-center gap-3 rounded-md border border-accent/40 bg-accent/12 px-6 py-3 text-sm font-medium text-accent shadow-orb transition hover:-translate-y-0.5"
                        data-cursor="Send"
                        onMouseEnter={() => playTone("hover")}
                        type="submit"
                      >
                        {contactStatus === "submitting" ? "Transmitting..." : "Send signal"}
                        <Send className="h-4 w-4" />
                      </button>
                    </div>

                    {contactStatus === "error" ? (
                      <p className="rounded-md border border-rose-300/25 bg-rose-300/10 px-4 py-3 text-sm text-rose-200">
                        {contactMessage}
                      </p>
                    ) : null}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="grid gap-3">
            {contactInfoCards.map((card) => (
              <div
                className="glass-panel panel-outline signal-panel p-5"
                key={card.title}
              >
                <div className="relative z-[1]">
                  <div className="inline-flex rounded-md themed-card p-3 text-accent">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <h3 className="headline mt-5 text-xl font-semibold text-text">{card.title}</h3>
                  {card.href ? (
                    <a
                      className="mt-3 block text-sm leading-7 text-dim transition hover:text-accent"
                      href={card.href}
                    >
                      {card.text}
                    </a>
                  ) : (
                    <p className="mt-3 text-sm leading-7 text-dim">{card.text}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
