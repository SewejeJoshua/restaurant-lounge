import { useState } from "react";
import { X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

const ReservationModal = ({ open, onClose }: ReservationModalProps) => {
  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    guests: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi, I'd like to make a reservation.\nName: ${form.name}\nDate: ${form.date}\nTime: ${form.time}\nGuests: ${form.guests}${form.message ? `\nNote: ${form.message}` : ""}`
    );
    window.open(`https://wa.me/15551234567?text=${text}`, "_blank");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleWhatsApp();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-md rounded-lg border border-border bg-card p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X size={20} />
            </button>

            <p className="mb-1 font-body text-sm font-medium uppercase tracking-[0.25em] text-primary">
              Reservation
            </p>
            <h3 className="mb-6 font-display text-2xl font-bold text-foreground">
              Book Your Table
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                maxLength={100}
                value={form.name}
                onChange={handleChange}
                className="w-full rounded border border-border bg-secondary px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="date"
                  name="date"
                  required
                  value={form.date}
                  onChange={handleChange}
                  className="w-full rounded border border-border bg-secondary px-4 py-3 font-body text-sm text-foreground focus:border-primary focus:outline-none"
                />
                <input
                  type="time"
                  name="time"
                  required
                  value={form.time}
                  onChange={handleChange}
                  className="w-full rounded border border-border bg-secondary px-4 py-3 font-body text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <select
                name="guests"
                required
                value={form.guests}
                onChange={handleChange}
                className="w-full rounded border border-border bg-secondary px-4 py-3 font-body text-sm text-foreground focus:border-primary focus:outline-none"
              >
                <option value="">Number of Guests</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
                <option value="9+">9+ Guests</option>
              </select>
              <textarea
                name="message"
                placeholder="Special requests (optional)"
                maxLength={500}
                value={form.message}
                onChange={handleChange}
                rows={3}
                className="w-full resize-none rounded border border-border bg-secondary px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />

              <button
                type="submit"
                className="bg-gold-gradient flex w-full items-center justify-center gap-2 rounded px-6 py-3 font-body text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
              >
                <MessageCircle size={16} />
                Reserve via WhatsApp
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ReservationModal;
