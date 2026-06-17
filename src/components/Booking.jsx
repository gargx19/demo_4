import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheckCircle, FiSend } from "react-icons/fi";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { serviceOptions } from "../data/siteData";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

function validate(form) {
  const nextErrors = {};
  if (!form.name.trim()) nextErrors.name = "Full name is required.";
  if (!/^[0-9+\-\s()]{8,}$/.test(form.phone.trim())) nextErrors.phone = "Enter a valid phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Enter a valid email address.";
  if (!form.service) nextErrors.service = "Choose a service.";
  if (!form.date) nextErrors.date = "Choose a preferred date.";
  if (!form.time) nextErrors.time = "Choose a preferred time.";
  return nextErrors;
}

export default function Booking() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showToast, setShowToast] = useState(false);
  const [submissions, setSubmissions] = useState([]);

  const minDate = useMemo(() => new Date().toISOString().split("T")[0], []);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const submitted = Object.fromEntries(new FormData(event.currentTarget).entries());
    const nextErrors = validate(submitted);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmissions((current) => [...current, { ...submitted, createdAt: new Date().toISOString() }]);
    setForm(initialForm);
    setShowToast(true);
    window.setTimeout(() => setShowToast(false), 3600);
  };

  const FieldError = ({ id }) =>
    errors[id] ? <p className="mt-2 text-xs font-semibold text-blush">{errors[id]}</p> : null;

  return (
    <section id="booking" className="relative py-24 sm:py-28">
      <div className="section-frame">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              align="left"
              eyebrow="Appointments"
              title="Book Your Luxury Beauty Session"
              copy="Share the service, date, and style direction you have in mind. demo 4 will shape the appointment into a calm premium ritual."
            />

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="glass-card metal-border rounded-lg p-5 sm:col-span-2 lg:col-span-1">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-champagne">New Client Luxury Welcome Offer</p>
                <p className="mt-2 text-sm leading-7 text-pearl/66">
                  Begin with a consultation-led service recommendation tailored to your moment.
                </p>
              </div>
              <a
                href="https://wa.me/910000000000"
                className="glass-card inline-flex items-center gap-3 rounded-lg px-5 py-4 text-sm font-bold text-pearl transition hover:-translate-y-1 hover:border-champagne/45 hover:text-champagne"
              >
                <FaWhatsapp aria-hidden="true" className="text-xl" />
                Chat on WhatsApp
              </a>
              <a
                href="https://instagram.com/"
                className="glass-card inline-flex items-center gap-3 rounded-lg px-5 py-4 text-sm font-bold text-pearl transition hover:-translate-y-1 hover:border-champagne/45 hover:text-champagne"
              >
                <FaInstagram aria-hidden="true" className="text-xl" />
                DM on Instagram
              </a>
            </div>

          </div>

          <ScrollReveal
            as="form"
            distance={48}
            rotate={3}
            onSubmit={handleSubmit}
            className="glass-card metal-border rounded-lg p-5 sm:p-7"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-pearl/72">Full Name</span>
                <input
                  className="luxury-input mt-2 rounded-lg px-4 py-3"
                  name="name"
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                />
                <FieldError id="name" />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-pearl/72">Phone Number</span>
                <input
                  className="luxury-input mt-2 rounded-lg px-4 py-3"
                  name="phone"
                  value={form.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  placeholder="+91 00000 00000"
                  autoComplete="tel"
                />
                <FieldError id="phone" />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-pearl/72">Email</span>
                <input
                  className="luxury-input mt-2 rounded-lg px-4 py-3"
                  name="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
                <FieldError id="email" />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-pearl/72">Service</span>
                <select
                  className="luxury-input mt-2 rounded-lg px-4 py-3"
                  name="service"
                  value={form.service}
                  onChange={(event) => updateField("service", event.target.value)}
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                <FieldError id="service" />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-pearl/72">Preferred Date</span>
                <input
                  className="luxury-input mt-2 rounded-lg px-4 py-3"
                  type="date"
                  name="date"
                  min={minDate}
                  value={form.date}
                  onChange={(event) => updateField("date", event.target.value)}
                />
                <FieldError id="date" />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-pearl/72">Preferred Time</span>
                <input
                  className="luxury-input mt-2 rounded-lg px-4 py-3"
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={(event) => updateField("time", event.target.value)}
                />
                <FieldError id="time" />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="text-sm font-semibold text-pearl/72">Message</span>
              <textarea
                className="luxury-input mt-2 min-h-32 rounded-lg px-4 py-3"
                name="message"
                value={form.message}
                onChange={(event) => updateField("message", event.target.value)}
                placeholder="Tell us about your occasion, preferred look, or timing notes."
              />
            </label>

            <button type="submit" className="shine-button mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full px-6 py-4 text-sm font-bold sm:w-auto">
              <FiSend aria-hidden="true" />
              Submit Booking Request
            </button>
          </ScrollReveal>
        </div>
      </div>

      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            className="fixed bottom-24 left-4 right-4 z-[125] mx-auto flex max-w-md items-center gap-3 rounded-lg border border-champagne/28 bg-night/90 px-5 py-4 text-pearl shadow-glow backdrop-blur-2xl sm:right-6 sm:left-auto"
            role="status"
          >
            <FiCheckCircle aria-hidden="true" className="text-2xl text-champagne" />
            <p className="text-sm font-semibold">Your demo booking request has been received.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
