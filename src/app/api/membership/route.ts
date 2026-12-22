import { formRoute } from "@/app/lib/form-route";

export const POST = formRoute({
  name: "membership",
  required: ["firstName", "lastName", "email"],
  missing: "Please fill in your first name, last name and email.",
  notice: (field) => ({
    to: process.env.MEMBERSHIP_TO_EMAIL || process.env.DONATION_TO_EMAIL,
    subject: "🤝 New Membership Submission",
    title: "New Membership Submission",
    badge: "Membership Form",
    color: "#8b5cf6",
    footer: "This is an automated message from your website membership form.",
    sections: [
      {
        title: "Personal Information",
        rows: [
          ["First Name", field("firstName")],
          ["Middle Name", field("middleName")],
          ["Last Name", field("lastName")],
          ["Age", field("age")],
          ["Gender", field("gender")],
          ["Marital Status", field("maritalStatus")],
          ["Children", field("children")],
          ["Family Size", field("familySize")],
        ],
      },
      {
        title: "Contact Details",
        rows: [
          ["Email", field("email")],
          ["Phone Number", field("phone")],
          ["Office Phone", field("officePhone")],
          ["Home Phone", field("homePhone")],
        ],
      },
      {
        title: "Address",
        rows: [
          ["Address", field("address")],
          ["City", field("city")],
          ["Province / State", field("province")],
          ["Postal / Zip Code", field("zip")],
        ],
      },
      {
        title: "Background",
        rows: [
          ["Education", field("education")],
          ["Employment", field("employment")],
        ],
      },
    ],
  }),
});
