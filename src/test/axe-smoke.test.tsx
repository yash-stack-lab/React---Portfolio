import { AxeResults } from "axe-core";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { Button } from "@/ui/button";
import { SectionHeading } from "@/ui/section-heading";
import { Tag } from "@/ui/tag";
import axe from "axe-core";

async function expectNoA11yViolations(container: HTMLElement): Promise<void> {
  const results: AxeResults = await axe.run(container, {
    rules: {
      // jsdom has no layout, so these rules cannot be meaningfully evaluated
      "color-contrast": { enabled: false },
    },
  });
  expect(
    results.violations.map((v) => `[${v.impact}] ${v.id}: ${v.help}`),
  ).toEqual([]);
}

describe("a11y smoke", () => {
  it("renders representative UI without axe violations", async () => {
    const { container } = render(
      <MemoryRouter>
        <main>
          <SectionHeading eyebrow="Work" title="Selected work" />
          <p>
            <Tag href="/work">All projects</Tag>
          </p>
          <Button variant="ghost">Contact</Button>
        </main>
      </MemoryRouter>,
    );
    await expectNoA11yViolations(container);
  });

  it("lints the footer social links inside MemoryRouter", async () => {
    const { container } = render(
      <MemoryRouter>
        <footer>
          <a href="https://github.com/kashtiyash">GitHub</a>
          <a href="https://www.linkedin.com/in/yash-kashti-23748a202/">
            LinkedIn
          </a>
        </footer>
      </MemoryRouter>,
    );
    await expectNoA11yViolations(container);
  });
});