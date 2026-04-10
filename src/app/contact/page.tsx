import type { Metadata } from "next";
import { Camera, Mail, MapPin, Music2, Phone, Pin } from "lucide-react";
import SectionReveal from "@/components/ui/section-reveal";
import { contactInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the LUMORA Beauty team.",
};

const socialLinks = [
  { href: contactInfo.instagram, label: "Instagram", icon: Camera },
  { href: contactInfo.tiktok, label: "TikTok", icon: Music2 },
  { href: contactInfo.pinterest, label: "Pinterest", icon: Pin },
];

export default function ContactPage() {
  return (
    <div className="section-padding space-y-8">
      <SectionReveal className="mx-auto w-full max-w-[1240px] rounded-[2rem] border border-lumora-brown/10 bg-white/88 p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.22em] text-lumora-muted">Contact</p>
        <h1 className="mt-2 font-display text-5xl leading-tight sm:text-6xl">
          We Would Love to Hear From You
        </h1>
      </SectionReveal>

      <div className="mx-auto grid w-full max-w-[1240px] gap-6 lg:grid-cols-[1fr_1fr]">
        <SectionReveal className="soft-card rounded-[1.6rem] p-5 sm:p-7">
          <h2 className="font-display text-3xl">Send a Message</h2>
          <form className="mt-4 space-y-3">
            <label className="block text-sm">
              <span className="mb-1 block text-lumora-muted">Full name</span>
              <input className="input-reset w-full text-sm" type="text" required />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block text-lumora-muted">Email</span>
              <input className="input-reset w-full text-sm" type="email" required />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block text-lumora-muted">Subject</span>
              <input className="input-reset w-full text-sm" type="text" required />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block text-lumora-muted">Message</span>
              <textarea className="input-reset min-h-28 w-full resize-y text-sm" required />
            </label>
            <button
              type="submit"
              className="btn-sheen rounded-xl bg-lumora-brown px-5 py-3 text-sm font-semibold text-lumora-white"
            >
              Send Message
            </button>
          </form>
        </SectionReveal>

        <SectionReveal delay={0.1} className="space-y-4">
          <div className="soft-card rounded-[1.6rem] p-5 sm:p-7">
            <h2 className="font-display text-3xl">Contact Details</h2>
            <ul className="mt-4 space-y-3 text-sm text-lumora-muted">
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-lumora-brown" />
                <a href={`mailto:${contactInfo.email}`} className="hover:text-lumora-brown">
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-lumora-brown" />
                <a href={`tel:${contactInfo.phone}`} className="hover:text-lumora-brown">
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={15} className="text-lumora-brown" />
                <span>{contactInfo.address}</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-2">
              {socialLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-lumora-brown/15 bg-white text-lumora-brown transition hover:bg-lumora-rose/20"
                    aria-label={link.label}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden rounded-[1.6rem] border border-lumora-brown/10">
            <iframe
              title="LUMORA Beauty map location"
              src="https://www.google.com/maps?q=742+Spring+Street,+Los+Angeles,+CA+90014&output=embed"
              loading="lazy"
              className="h-[320px] w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}
