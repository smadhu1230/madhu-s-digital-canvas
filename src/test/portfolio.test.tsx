import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import ImagePreview from "@/components/ImagePreview";
import Navbar from "@/components/Navbar";
import Index from "@/pages/Index";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("portfolio interactions", () => {
  it("renders every original portfolio section", () => {
    const { container } = render(<Index />);
    const ids = [...container.querySelectorAll("main section[id]")].map(section => section.id);
    expect(ids).toEqual(["home", "projects", "about", "experience", "skills", "achievements", "volunteering", "certifications", "hackathons", "education", "contact"]);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("Madhumitha");
  });

  it("filters project categories and opens a real project detail", async () => {
    render(<ProjectsSection />);
    expect(screen.getByText("Live Music Web Application")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Research" }));
    await waitFor(() => expect(screen.getByText("1 project shown")).toBeTruthy());
    const openProject = screen.getByRole("button", { name: "View details: Secure Image Encryption Research" });
    fireEvent.click(openProject);
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("heading").textContent).toContain("Secure Image Encryption Research");
    expect(within(dialog).queryByText("Live demo")).toBeNull();
    fireEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("features both new full-stack projects before the original four", async () => {
    render(<ProjectsSection />);
    const projectCards = screen.getAllByRole("article");
    expect(projectCards).toHaveLength(6);
    expect(within(projectCards[0]).getByRole("heading").textContent).toContain("SmartSpend AI");
    expect(within(projectCards[1]).getByRole("heading").textContent).toContain("EventAssist AI");
    expect(within(projectCards[0]).getByRole("link", { name: /Live demo: SmartSpend/ }).getAttribute("href")).toBe("https://smartspend-ai-oqly.onrender.com/");
    expect(within(projectCards[0]).getByRole("link", { name: /Source code: SmartSpend/ }).getAttribute("href")).toBe("https://github.com/smadhu1230/SmartSpend-AI");
    expect(within(projectCards[1]).getByRole("link", { name: /Live demo: EventAssist/ }).getAttribute("href")).toBe("https://eventassistai.onrender.com/");
    expect(within(projectCards[1]).getByRole("link", { name: /Source code: EventAssist/ }).getAttribute("href")).toBe("https://github.com/smadhu1230/EventAssistAI");
    fireEvent.click(within(projectCards[0]).getByRole("button", { name: /View details: SmartSpend/ }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText("MySQL (local)")).toBeTruthy();
    expect(within(dialog).getByText("TiDB Cloud (online)")).toBeTruthy();
    expect(within(dialog).getByText("Key features")).toBeTruthy();
    expect(within(dialog).getByRole("img").getAttribute("src")).toContain("smartspend-dashboard");
  });

  it("filters the new projects and exposes EventAssist's AI implementation", async () => {
    render(<ProjectsSection />);
    fireEvent.click(screen.getByRole("button", { name: "Full-stack" }));
    expect(screen.getByText("2 projects shown")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "AI / ML" }));
    expect(screen.getByText("1 project shown")).toBeTruthy();
    expect(screen.getByRole("button", { name: "AI / ML" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: /View details: EventAssist/ }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText("Multinomial Naive Bayes")).toBeTruthy();
    expect(within(dialog).getByText("Laplace Smoothing")).toBeTruthy();
    expect(within(dialog).getByText("Google OAuth 2.0")).toBeTruthy();
    expect(within(dialog).getByText(/2 days \(1 day development, 1 day deployment\)/)).toBeTruthy();
    expect(within(dialog).getByRole("img").getAttribute("src")).toContain("eventassist-dashboard");
  });

  it("opens and closes an image preview", async () => {
    render(<ImagePreview src="/example.jpg" alt="Certificate example"/>);
    fireEvent.click(screen.getByRole("button", { name: "View image: Certificate example" }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("img").getAttribute("src")).toBe("/example.jpg");
    fireEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("opens the navigation and closes it when a section is selected", () => {
    render(<Navbar/>);
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    const nav = screen.getByRole("navigation", { name: "Mobile navigation" });
    expect(within(nav).getByRole("link", { name: "Achievements" }).getAttribute("href")).toBe("#achievements");
    fireEvent.click(within(nav).getByRole("link", { name: "Achievements" }));
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).toBeNull();
  });

  it("shows successful contact submission only when the response succeeds", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactSection/>);
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Test Visitor" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "test@example.com" } });
    fireEvent.change(screen.getByLabelText("Your message"), { target: { value: "Hello!" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect((await screen.findByRole("status")).textContent).toContain("submitted");
    expect(fetchMock.mock.calls[0][1].body).toContain("form-name=contact");
  });

  it("preserves the draft if a contact submission fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    render(<ContactSection/>);
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Test Visitor" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "test@example.com" } });
    fireEvent.change(screen.getByLabelText("Your message"), { target: { value: "Please preserve this message" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect((await screen.findByRole("alert")).textContent).toContain("Could not submit");
    expect((screen.getByLabelText("Your message") as HTMLTextAreaElement).value).toBe("Please preserve this message");
  });
});
