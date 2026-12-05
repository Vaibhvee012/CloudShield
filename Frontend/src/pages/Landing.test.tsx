import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { TOKEN_KEY } from "../services/api";
import Landing from "./Landing";

const renderLanding = () =>
  render(
    <MemoryRouter>
      <Landing />
    </MemoryRouter>
  );

describe("Landing", () => {
  it("renders the hero badge, headline, and CTAs for a signed-out visitor", () => {
    renderLanding();

    const main = within(screen.getByRole("main"));
    expect(
      main.getByText("Cloud Security Posture Management")
    ).toBeInTheDocument();
    expect(main.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Secure your cloud,\s*confidently\./
    );

    expect(
      main.getByRole("link", { name: /connect aws/i })
    ).toHaveAttribute("href", "/register");
    expect(
      main.getByRole("link", { name: /explore platform/i })
    ).toHaveAttribute("href", "/platform");
  });

  it("routes Connect AWS to /connect and final CTA to /dashboard when signed in", () => {
    localStorage.setItem(TOKEN_KEY, "session-token");

    renderLanding();

    const main = within(screen.getByRole("main"));
    expect(
      main.getByRole("link", { name: /connect aws/i })
    ).toHaveAttribute("href", "/connect");

    const ctaHeading = screen.getByRole("heading", {
      name: /take control of your cloud security\./i,
    });
    const ctaSection = ctaHeading.closest("section")!;
    expect(
      within(ctaSection).getByRole("link", { name: /get started/i })
    ).toHaveAttribute("href", "/dashboard");
  });

  it("displays an illustrative dashboard preview clearly marked as sample data", () => {
    renderLanding();

    const preview = within(
      screen.getByLabelText("Illustrative CloudShield dashboard preview")
    );
    expect(preview.getByText("Sample Preview")).toBeInTheDocument();
    expect(preview.getByText("Security Posture Score")).toBeInTheDocument();
    expect(preview.getByText("Total Resources")).toBeInTheDocument();
    expect(preview.getByText("Open Findings")).toBeInTheDocument();
    expect(preview.getByText("Critical Findings")).toBeInTheDocument();
    expect(preview.getByText("Cloud Infrastructure Map")).toBeInTheDocument();
    expect(preview.getByText("Recent Findings")).toBeInTheDocument();
  });

  it("renders Platform Features, How It Works, Security Features, and Final CTA", () => {
    renderLanding();

    const featuresHeading = screen.getByRole("heading", {
      name: /everything you need to understand your aws security posture\./i,
    });
    const featuresSection = within(featuresHeading.closest("section")!);
    expect(
      featuresSection.getByText("Cloud Resource Discovery")
    ).toBeInTheDocument();
    expect(
      featuresSection.getByText("Security Posture Scoring")
    ).toBeInTheDocument();
    expect(
      featuresSection.getByText("Intelligent Risk Analysis")
    ).toBeInTheDocument();
    expect(
      featuresSection.getByText("AI Security Assistant")
    ).toBeInTheDocument();
    expect(
      featuresSection.getByText("Automated Remediation")
    ).toBeInTheDocument();
    expect(
      featuresSection.getByText("Audit Logs and Monitoring")
    ).toBeInTheDocument();

    expect(screen.getByText("Connect your AWS Account")).toBeInTheDocument();
    expect(
      screen.getByText("Discover and Analyze Cloud Resources")
    ).toBeInTheDocument();
    expect(screen.getByText("Resolve Security Risks")).toBeInTheDocument();

    expect(screen.getByText("Misconfiguration detection")).toBeInTheDocument();
    expect(screen.getByText("Risk prioritization")).toBeInTheDocument();
    expect(screen.getByText("Security recommendations")).toBeInTheDocument();
    expect(screen.getByText("Centralized findings")).toBeInTheDocument();
    expect(screen.getByText("Remediation tracking")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: /take control of your cloud security\./i,
      })
    ).toBeInTheDocument();
  });
});
