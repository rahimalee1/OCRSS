import { formRoute } from "@/app/lib/form-route";

export const POST = formRoute({
  name: "newsletter",
  required: ["email"],
  missing: "Please enter your email address.",
  notice: (field) => ({
    to: process.env.NEWSLETTER_TO_EMAIL || process.env.CONTACT_TO_EMAIL,
    subject: "📰 New Newsletter Subscription",
    title: "New Newsletter Subscription",
    badge: "Newsletter Signup",
    color: "#10b981",
    footer: "This is an automated message from your website newsletter form.",
    sections: [
      {
        rows: [
          ["Subscriber Email", field("email")],
          ["Source", field("source") || "Newsletter sidebar"],
        ],
      },
    ],
  }),
});
