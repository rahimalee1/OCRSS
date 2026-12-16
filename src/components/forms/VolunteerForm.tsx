"use client";

import { Area, Email, GENDERS, Group, Select, Submit, Text, YES_NO, usePost } from "./fields";

export default function VolunteerForm({ onDone }: { onDone?: () => void }) {
  const { onSubmit, ...state } = usePost("/api/volunteer", "Thank you. Your volunteer application has been sent.", onDone);
  return (
    <form onSubmit={onSubmit}>
      <Group title="About you">
        <Text name="firstName" label="First name" required autoComplete="given-name" span="c3" />
        <Text name="lastName" label="Last name" required autoComplete="family-name" span="c3" />
        <Email span="c3" />
        <Text name="phone" label="Phone" type="tel" autoComplete="tel" span="c3" />
        <Text name="dob" label="Date of birth" type="date" autoComplete="bday" span="c3" />
        <Select name="gender" label="Gender" options={GENDERS} span="c3" />
        <Text name="address" label="Street address" autoComplete="street-address" />
        <Text name="city" label="City" autoComplete="address-level2" span="c2" />
        <Text name="state" label="Province" autoComplete="address-level1" span="c2" />
        <Text name="zip" label="Postal code" autoComplete="postal-code" span="c2" />
      </Group>
      <Group title="When you are free">
        <Text name="availableDays" label="Days" hint="For example: Monday, Wednesday and Saturday" span="c3" />
        <Text name="availableTime" label="Times" hint="For example: 4 to 8 PM" span="c3" />
        <Select name="shiftLength" label="Preferred shift" options={[["1-hour", "1 hour"], ["2-hour", "2 hours"], ["3-hour", "3 hours"], ["4-hour", "4 hours"]]} span="c3" />
        <Text name="availabilityStart" label="Earliest start date" type="date" span="c3" />
      </Group>
      <Group title="What you would like to do">
        <Select name="previousExperience" label="Have you volunteered before?" options={YES_NO} span="c3" />
        <Text name="languages" label="Languages you speak" span="c3" />
        <Area name="skills" label="Skills you can share" hint="For example: teaching, driving, first aid, event planning" />
        <Area name="workType" label="Work that interests you" hint="For example: outreach, fundraising, helping at events" />
        <Area name="motivation" label="Why OCRSS?" />
      </Group>
      <Group title="Emergency contact">
        <Text name="emergencyName" label="Name" span="c2" />
        <Text name="emergencyRelationship" label="Relationship" span="c2" />
        <Text name="emergencyPhone" label="Phone" type="tel" span="c2" />
      </Group>
      <Group title="Your consent">
        <Select name="backgroundCheckConsent" label="I agree to a background check" options={YES_NO} span="c3" />
        <Select name="liabilityWaiver" label="I agree to a liability waiver" options={YES_NO} span="c3" />
        <Select name="mediaRelease" label="You may use photos of me" options={YES_NO} span="c3" />
        <Select name="futureCommunicationConsent" label="You may contact me about future work" options={YES_NO} span="c3" />
      </Group>
      <Submit {...state} idle="Send my application" busy="Sending" />
    </form>
  );
}
