import { describe, expect, it } from "vitest";
import { SOCIAL_ICONS } from "@/client/components/siteFooter/socialIcons";
import { getFooterMenu } from "./footer";

const { columns, legal, social } = getFooterMenu();

describe("getFooterMenu", () => {
  it("labels links with their visible text, not the CMS entry name", () => {
    const labels = [...columns.flatMap(({ links }) => links), ...legal].map(
      ({ label }) => label,
    );
    expect(labels).toContain("Error Monitoring");
    expect(labels.filter((label) => /menu button/i.test(label))).toEqual([]);
  });

  it("keeps the four columns in order", () => {
    expect(columns.map(({ title }) => title)).toEqual([
      "Company",
      "Platform",
      "Solutions",
      "Get Help",
    ]);
  });

  it("uses absolute links, which work wherever the changelog is served", () => {
    const links = [...columns.flatMap((column) => column.links), ...legal];
    for (const { href } of [...links, ...social]) {
      expect(href).toMatch(/^https:\/\//);
    }
  });

  it("has an icon for every social link", () => {
    for (const { label } of social) {
      expect(SOCIAL_ICONS).toHaveProperty(label);
    }
  });
});
