import assert from "node:assert/strict";
import { test } from "node:test";
import { enquirySchema } from "./schemas.ts";

const enquiry = {
  fullName: "Priya Nair",
  phone: "9840822267",
  projectType: "Residential construction",
  projectLocation: "Anna Nagar",
  projectDescription: "I would like to discuss a new home project.",
  preferredContact: "phone",
  privacyConsent: true,
};

test("enquiry schema requires an email address", () => {
  const result = enquirySchema.safeParse(enquiry);

  assert.equal(result.success, false);
});

test("enquiry schema accepts a valid email address", () => {
  const result = enquirySchema.safeParse({ ...enquiry, email: "priya@example.com" });

  assert.ok(result.success);
  assert.equal(result.data.email, "priya@example.com");
});
