import Link from "next/link";
import WelcomeArc from "@/components/motion/WelcomeArc";
import Icon from "@/components/ui/Icon";
import SheetButton from "@/components/ui/SheetButton";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { NAV } from "@/content/nav";
import { SERVICES } from "@/content/services";
import { INCORPORATION_NO, ORG_NAME } from "@/lib/site";
import { FACEBOOK_URL, LINKEDIN_URL, X_URL } from "@/lib/social-links";
import { mailTo, keepPostcode, mapsUrl, phoneToTel, phoneToWhatsApp, type SiteContactConfig } from "@/app/lib/site-contact";

const SOCIAL = [
  { name: "facebook", label: "Facebook", href: FACEBOOK_URL },
  { name: "linkedin", label: "LinkedIn", href: LINKEDIN_URL },
  { name: "x", label: "X", href: X_URL },
] as const;

export default function Footer({ contact }: { contact: SiteContactConfig }) {
  const out = { target: "_blank", rel: "noopener noreferrer", className: "text-link inline-block font-normal" };
  return (
    <footer className="site-footer on-shade">
      <WelcomeArc />
      <div className="wrap">
        <div className="mx-auto max-w-5xl text-center">
          <p className="display d2">There is room in the shade.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <SheetButton sheet="donate" className="btn btn-give">Donate</SheetButton>
            <SheetButton sheet="volunteer" className="btn btn-line">Volunteer</SheetButton>
            <SheetButton sheet="member" className="btn btn-line">Become a member</SheetButton>
          </div>
        </div>

        <div className="mt-[clamp(4rem,9vw,8rem)] grid grid-cols-[0.6fr_1fr] gap-x-6 gap-y-12 md:grid-cols-2 md:gap-x-10 lg:grid-cols-[1.3fr_0.7fr_1.1fr_1.5fr]">
          <div className="max-md:col-span-2">
            <h2 className="field-label soft">Visit or write</h2>
            <address className="mt-3 space-y-2 not-italic">
              <p><a href={mapsUrl(contact.address)} {...out} className="text-link box-decoration-clone font-normal leading-loose">{keepPostcode(contact.address)}</a></p>
              <p><a href={mailTo(contact.email)} className="text-link inline-block font-normal">{contact.email}</a></p>
              <p>
                <a href={phoneToTel(contact.phone)} className="text-link inline-block font-normal">{contact.phone}</a>
                <span className="soft"> or </span>
                <a href={phoneToWhatsApp(contact.phone)} {...out}>WhatsApp</a>
              </p>
            </address>
          </div>
          <nav aria-label="Pages">
            <h2 className="field-label soft">Pages</h2>
            <ul className="mt-2">
              {NAV.map((n) => (
                <li key={n.href}><Link href={n.href} className="arc">{n.label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Services">
            <h2 className="field-label soft">Services</h2>
            <ul className="mt-2">
              {SERVICES.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="arc">{s.title}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="max-md:col-span-2">
            <NewsletterForm source="footer" />
            <ul className="mt-7 flex gap-3">
              {SOCIAL.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`OCRSS on ${s.label}`} className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-leaf-light hover:text-ink">
                    <Icon name={s.name} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start gap-6 border-t border-white/20 py-8 sm:flex-row sm:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/seal.svg" alt="OCRSS seal: three figures under an arch, ringed by laurel" width={88} height={88} loading="lazy" />
          <div className="small soft">
            <p>© {new Date().getFullYear()} {ORG_NAME}. BC society {INCORPORATION_NO}.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
