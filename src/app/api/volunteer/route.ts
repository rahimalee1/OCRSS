import { formRoute } from "@/app/lib/form-route";

export const POST = formRoute({
  name: "volunteer",
  required: ["firstName", "lastName", "email"],
  missing: "Please fill in your first name, last name and email.",
  notice: (field) => ({
    to: process.env.VOLUNTEER_TO_EMAIL || process.env.MEMBERSHIP_TO_EMAIL || process.env.DONATION_TO_EMAIL,
    subject: "🙋 New Volunteer Submission",
    title: "New Volunteer Submission",
    badge: "Volunteer Form",
    color: "#f59e0b",
    footer: "This is an automated message from your website volunteer form.",
    sections: [
      {
        title: "Personal Information",
        rows: [
          ["First Name", field("firstName")],
          ["Last Name", field("lastName")],
          ["Date of Birth", field("dob")],
          ["Gender / Sex", field("gender")],
        ],
      },
      {
        title: "Contact Details",
        rows: [
          ["Email", field("email")],
          ["Phone Number", field("phone")],
        ],
      },
      {
        title: "Address",
        rows: [
          ["Address", field("address")],
          ["City", field("city")],
          ["State / Province", field("state")],
          ["Zip / Postal Code", field("zip")],
        ],
      },
      {
        title: "Availability",
        rows: [
          ["Days Available", field("availableDays")],
          ["Available Time", field("availableTime")],
          ["Preferred Shift Length", field("shiftLength")],
          ["Availability Start Date", field("availabilityStart")],
          ["Availability End Date", field("availabilityEnd")],
        ],
      },
      {
        title: "Emergency Contact",
        rows: [
          ["Name", field("emergencyName")],
          ["Relationship", field("emergencyRelationship")],
          ["Phone", field("emergencyPhone")],
        ],
      },
      {
        title: "Experience & Skills",
        rows: [
          ["Previous Volunteer Experience", field("previousExperience")],
          ["Relevant Skills / Qualifications", field("skills")],
          ["Languages Spoken", field("languages")],
          ["Type of Work Interested In", field("workType")],
        ],
      },
      {
        title: "Consent & Background",
        rows: [
          ["Background Check Consent", field("backgroundCheckConsent")],
          ["Liability Waiver", field("liabilityWaiver")],
          ["Photo / Media Release", field("mediaRelease")],
          ["Motivation", field("motivation")],
          ["Future Communication Consent", field("futureCommunicationConsent")],
        ],
      },
    ],
  }),
});
