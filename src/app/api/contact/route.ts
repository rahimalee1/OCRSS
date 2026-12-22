import { formRoute } from "@/app/lib/form-route";

export const POST = formRoute({
  name: "contact",
  required: ["name", "email", "message"],
  missing: "Please fill in your name, email and message.",
  notice: (field) => ({
    to: process.env.CONTACT_TO_EMAIL || process.env.DONATION_TO_EMAIL,
    subject: `✉️ New Contact Message: ${field("subject").slice(0, 150) || "No Subject"}`,
    title: "New Contact Message",
    badge: "Contact Form",
    color: "#3b82f6",
    footer: "This is an automated message from your website contact form.",
    sections: [
      {
        rows: [
          ["Name", field("name")],
          ["Email", field("email")],
          ["Phone", field("phone")],
          ["Subject", field("subject")],
          ["Message", field("message"), true],
        ],
      },
    ],
  }),
});
