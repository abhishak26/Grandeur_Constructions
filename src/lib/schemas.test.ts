import assert from "node:assert/strict";
import { test } from "node:test";
import { enquirySchema, projectSchema } from "./schemas.ts";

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

test("project schema accepts only completed and design statuses", () => {
  const project = {
    name: "Chennai Residence",
    slug: "chennai-residence",
    category: "residential",
    description: "A completed home project in Chennai.",
    status: "completed",
    featured: false,
    featuredOrder: 0,
    published: true,
    images: [],
  };

  assert.ok(projectSchema.safeParse(project).success);
  assert.equal(projectSchema.safeParse({ ...project, status: "ongoing" }).success, false);
});
