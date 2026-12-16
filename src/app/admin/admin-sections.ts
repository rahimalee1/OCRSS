import type { SiteImageKey } from "@/app/lib/site-images";

export interface SectionImage {
  key: SiteImageKey;
  label: string;
  description: string;
}

export interface AdminSection {
  id: string;
  pageName: string;
  description: string;
  href: string;
  images: SectionImage[];
}

export const ADMIN_SECTIONS: AdminSection[] = [
  {
    id: "brand",
    pageName: "Logo",
    description: "The logo in the header of every page",
    href: "/admin/brand",
    images: [
      { key: "logo", label: "Logo", description: "Use a square or wide image with no empty border. A transparent PNG looks best. The society name is written beside it automatically." },
    ],
  },
  {
    id: "home",
    pageName: "Home",
    description: "Images on the home page",
    href: "/admin/home",
    images: [
      { key: "homeHero", label: "Hero banner", description: "Arch photo at the top of the home page. Portrait photos work best" },
      { key: "donateBanner", label: "Donate section banner", description: "Photo behind the donation section" },
    ],
  },
  {
    id: "about",
    pageName: "About Us",
    description: "Images on the About page",
    href: "/admin/about",
    images: [
      { key: "aboutBanner", label: "Page banner", description: "Arch photo beside the About title. Portrait photos work best" },
      { key: "aboutUs", label: "Who We Are image", description: "Main image in the Who We Are section" },
      { key: "aboutCtaBg", label: "CTA background", description: "Photo behind the closing call to action" },
    ],
  },
  {
    id: "services",
    pageName: "Services",
    description: "Images on the Our Services page",
    href: "/admin/services",
    images: [
      { key: "servicesBanner", label: "Page banner", description: "Middle arch at the top of the Services page. A portrait photo of one person works best" },
    ],
  },
  {
    id: "contact",
    pageName: "Contact",
    description: "Images on the Contact page",
    href: "/admin/contact",
    images: [
      { key: "contactBanner", label: "Page banner", description: "Wide arch under the Contact title. Landscape photos work best" },
      { key: "contactFormImage", label: "Form side image", description: "Image beside the contact form" },
    ],
  },
  {
    id: "events",
    pageName: "Events",
    description: "Images on the Events page",
    href: "/admin/events",
    images: [
      { key: "eventsBanner", label: "Page banner", description: "Large photo beside the Events title. Portrait photos with room around people work best" },
    ],
  },
  {
    id: "other",
    pageName: "Other (shared)",
    description: "Images used in multiple or shared sections",
    href: "/admin/other",
    images: [
      { key: "volunteerBg", label: "Volunteer section background", description: "Photo beside the volunteer and membership invitations" },
    ],
  },
];
