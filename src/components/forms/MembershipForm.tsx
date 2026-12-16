"use client";

import { Email, GENDERS, Group, Select, Submit, Text, YES_NO, usePost } from "./fields";

const PROVINCES: [string, string][] = [
  ["BC", "British Columbia"], ["ON", "Ontario"], ["QC", "Quebec"], ["AB", "Alberta"], ["MB", "Manitoba"],
  ["SK", "Saskatchewan"], ["NS", "Nova Scotia"], ["NB", "New Brunswick"], ["PE", "Prince Edward Island"],
  ["NL", "Newfoundland and Labrador"], ["YT", "Yukon"], ["NT", "Northwest Territories"], ["NU", "Nunavut"],
];
const FAMILY_SIZES: [string, string][] = [
  ...["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].map((n): [string, string] => [n, n]),
  ["10+", "More than 10"],
];

export default function MembershipForm({ onDone }: { onDone?: () => void }) {
  const { onSubmit, ...state } = usePost("/api/membership", "Thank you. Your membership request has been sent.", onDone);
  return (
    <form onSubmit={onSubmit}>
      <Group title="About you">
        <Text name="firstName" label="First name" required autoComplete="given-name" span="c3" />
        <Text name="lastName" label="Last name" required autoComplete="family-name" span="c3" />
        <Text name="middleName" label="Middle name" autoComplete="additional-name" span="c3" />
        <Text name="age" label="Age" type="number" min={0} inputMode="numeric" span="c3" />
        <Select name="gender" label="Gender" options={GENDERS} span="c3" />
        <Select name="maritalStatus" label="Marital status" options={[["married", "Married"], ["single", "Single"], ["separated", "Separated"], ["widow", "Widowed"]]} span="c3" />
      </Group>
      <Group title="How to reach you">
        <Email />
        <Text name="phone" label="Mobile phone" type="tel" autoComplete="tel" span="c3" />
        <Text name="homePhone" label="Home phone" type="tel" span="c3" />
        <Text name="address" label="Street address" autoComplete="street-address" />
        <Text name="city" label="City" autoComplete="address-level2" span="c2" />
        <Select name="province" label="Province" options={PROVINCES} span="c2" />
        <Text name="zip" label="Postal code" autoComplete="postal-code" span="c2" />
      </Group>
      <Group title="Work and family">
        <Text name="education" label="Education" span="c3" />
        <Select name="employment" label="Employment" options={[["employed", "Employed"], ["unemployed", "Looking for work"], ["student", "Student"]]} span="c3" />
        <Select name="children" label="Do you have children?" options={YES_NO} span="c3" />
        <Select name="familySize" label="People in your family" options={FAMILY_SIZES} span="c3" />
      </Group>
      <Submit {...state} idle="Send my request" busy="Sending" />
    </form>
  );
}
