import type { Metadata } from "next";
import { mailTo, keepPostcode, mapsUrl, phoneToTel, phoneToWhatsApp } from "@/app/lib/site-contact";
import { getSiteContact } from "@/app/lib/site-contact-store";
import { getSiteImages } from "@/app/lib/site-images";
import ContactForm from "@/components/forms/ContactForm";
import PageHero from "@/components/sections/PageHero";
import Photo from "@/components/ui/Photo";
import SheetButton from "@/components/ui/SheetButton";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact us in Vancouver",
  description: "Call, write, message on WhatsApp or visit OCRSS on Nanaimo Street in Vancouver. Ask for settlement help, or offer to volunteer.",
  path: "/contact",
});

export default async function ContactPage() {
  const [images, contact] = await Promise.all([getSiteImages(), getSiteContact()]);
  return (
    <main>
      <PageHero
        title="Talk to us"
        lead="Ask for help, offer some, or just say hello."
        layout="wide"
        photo={images.contactBanner}
        alt={images.contactBanner.startsWith("http") ? "OCRSS" : undefined}
      >
        <dl className="mt-6 grid border-t border-line text-[1.125rem]">
          {[
            ["Phone", <><a key="p" href={phoneToTel(contact.phone)} className="text-link inline-block py-1.5">{contact.phone}</a> or <a key="w" href={phoneToWhatsApp(contact.phone)} target="_blank" rel="noopener noreferrer" className="text-link inline-block py-1.5">WhatsApp</a></>],
            ["Email", <a key="e" href={mailTo(contact.email)} className="text-link inline-block py-1.5 break-all">{contact.email}</a>],
            ["Office", <a key="a" href={mapsUrl(contact.address)} target="_blank" rel="noopener noreferrer" className="text-link box-decoration-clone py-1.5 leading-loose">{keepPostcode(contact.address)}</a>],
          ].map(([k, v], i) => (
            <div key={i} className="grid grid-cols-[4.5rem_1fr] items-start gap-4 border-b border-line py-2">
              <dt className="soft py-1.5">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section id="contact-form" className="wrap sect grid items-start gap-x-[clamp(2.5rem,7vw,8rem)] gap-y-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]" aria-labelledby="write">
        <div>
          <h2 id="write" className="display d2 mb-8">Write to us</h2>
          <ContactForm />
        </div>
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
          <div className="arch aspect-square"><Photo className={images.contactFormImage.startsWith("http") ? "origin-left scale-105" : undefined} src={images.contactFormImage} alt={images.contactFormImage.startsWith("http") ? "" : undefined} focus={images.contactFormImage.startsWith("http") ? "50% 38%" : undefined} sizes="(min-width: 1024px) 40vw, 92vw" /></div>
          <p className="lead mt-7 max-w-[34ch]">Have a few hours to give? We would love to meet you.</p>
          <SheetButton sheet="volunteer" className="btn btn-line mt-5">Become a volunteer</SheetButton>
        </div>
      </section>

      <section className="meets-footer bg-ground-2" aria-labelledby="find-us">
        <div className="wrap grid items-end gap-8 py-[clamp(3.5rem,7vw,7rem)] lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            <h2 id="find-us" className="lead soft">Find us at</h2>
            <p className="display d2 mt-2 text-forest">{contact.address.split(/,\s*Vancouver/i)[0]}</p>
            <p className="lead mt-4">{keepPostcode(contact.address.match(/Vancouver.*$/i)?.[0] ?? "")}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a href={mapsUrl(contact.address)} target="_blank" rel="noopener noreferrer" className="btn btn-solid">Get directions</a>
            <a href={phoneToTel(contact.phone)} className="btn btn-line">Call first</a>
          </div>
        </div>
      </section>
    </main>
  );
}
