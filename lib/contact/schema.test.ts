import { describe, expect, it } from "vitest";
import { contactLeadSchema } from "@/lib/contact/schema";

describe("contactLeadSchema", () => {
  it("accepts minimal valid payload", () => {
    const r = contactLeadSchema.safeParse({
      name: "Jane",
      email: "jane@example.com",
      message: "Need a site visit next week.",
      source: "contact",
      website: "",
    });
    expect(r.success).toBe(true);
    if (r.success) {
      expect(r.data.phone).toBeUndefined();
    }
  });

  it("rejects invalid email", () => {
    const r = contactLeadSchema.safeParse({
      name: "Jane",
      email: "not-an-email",
      message: "Hello there",
      source: "contact",
      website: "",
    });
    expect(r.success).toBe(false);
  });

  it("rejects short message", () => {
    const r = contactLeadSchema.safeParse({
      name: "Jane",
      email: "jane@example.com",
      message: "hi",
      source: "foundations-hub",
      website: "",
    });
    expect(r.success).toBe(false);
  });

  it("accepts snow-removal-hub without email or phone", () => {
    const r = contactLeadSchema.safeParse({
      name: "Terry Test",
      message: "Topic: seasonal-snow-contract\nProperty address: 1 Main St\nProperty type: Plaza",
      source: "snow-removal-hub",
      website: "",
    });
    expect(r.success).toBe(true);
  });

  it("accepts snow-removal-hub without email", () => {
    const r = contactLeadSchema.safeParse({
      name: "Terry Test",
      phone: "7056194902",
      message: "Topic: seasonal-snow-contract\nProperty address: 1 Main St\nProperty type: Plaza",
      source: "snow-removal-hub",
      website: "",
    });
    expect(r.success).toBe(true);
  });

  it("rejects other sources without email", () => {
    const r = contactLeadSchema.safeParse({
      name: "Jane",
      message: "Need a site visit next week.",
      source: "contact",
      website: "",
    });
    expect(r.success).toBe(false);
  });

  it("accepts snow-commercial-landing source", () => {
    const r = contactLeadSchema.safeParse({
      name: "Pat",
      email: "pat@example.com",
      message: "Coverage check for 123 Main St Barrie commercial plaza.",
      source: "snow-commercial-landing",
      website: "",
    });
    expect(r.success).toBe(true);
  });
});
