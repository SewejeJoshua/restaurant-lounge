import { MapPin, Phone, Clock, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-secondary">
      <div className="container mx-auto px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Info */}
          <div>
            <h3 className="mb-6 font-display text-2xl font-bold text-primary">AURUM</h3>
            <p className="mb-6 font-body text-sm font-light leading-relaxed text-muted-foreground">
              A culinary haven where every detail is designed to delight. Join us for an unforgettable experience.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground transition-colors hover:text-primary">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-muted-foreground transition-colors hover:text-primary">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-6 font-display text-lg font-semibold text-foreground">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-primary" />
                <p className="font-body text-sm text-muted-foreground">
                  123 Golden Avenue, Downtown District, NY 10001
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-primary" />
                <p className="font-body text-sm text-muted-foreground">+1 (555) 123-4567</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-primary" />
                <div className="font-body text-sm text-muted-foreground">
                  <p>Mon – Fri: 5PM – 12AM</p>
                  <p>Sat – Sun: 12PM – 1AM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div>
            <h4 className="mb-6 font-display text-lg font-semibold text-foreground">Find Us</h4>
            <div className="overflow-hidden rounded-lg">
              <iframe
                title="Restaurant Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.74076737932881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="200"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container mx-auto flex items-center justify-center px-6 py-6">
          <p className="font-body text-xs text-muted-foreground">
            © {new Date().getFullYear()} Aurum Restaurant & Lounge. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
