import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../services/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../services/api")>()),
  getSecurityPosture: vi.fn(),
  getRemediationActions: vi.fn(),
  chatWithAI: vi.fn(),
}));

import {
  ApiError,
  chatWithAI,
  getRemediationActions,
  getSecurityPosture,
} from "../services/api";
import { posture } from "../test/factories";
import AIAssistant from "./AIAssistant";

const READY_PLACEHOLDER = "Ask CloudShield AI about your cloud security...";
const CRITICAL_QUESTION = "What are my most critical security risks?";

const renderAssistant = () =>
  render(
    <MemoryRouter>
      <AIAssistant />
    </MemoryRouter>
  );

const answerWith = (response: string) =>
  vi.mocked(chatWithAI).mockResolvedValue({ data: { response } });

beforeEach(() => {
  vi.clearAllMocks();

  vi.mocked(getSecurityPosture).mockResolvedValue(posture("READY"));
  vi.mocked(getRemediationActions).mockResolvedValue({
    data: [{ id: "a1" }, { id: "a2" }],
  });
  answerWith("Here is my answer.");
});

describe("before the assistant can be used", () => {
  it("shows a loading message first", () => {
    vi.mocked(getSecurityPosture).mockReturnValue(new Promise(() => {}));

    renderAssistant();

    expect(screen.getByText("Loading your security context...")).toBeInTheDocument();
  });

  it("asks a new user to connect AWS, disables the input and never calls the AI", async () => {
    vi.mocked(getSecurityPosture).mockResolvedValue(posture("NOT_CONNECTED"));

    renderAssistant();

    expect(await screen.findByText("Connect your AWS account first")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Connect AWS" })).toHaveAttribute(
      "href",
      "/connect"
    );
    expect(
      screen.getByPlaceholderText("Connect AWS and run a scan to start chatting")
    ).toBeDisabled();
    expect(screen.getByText("Connect AWS to start")).toBeInTheDocument();
    expect(chatWithAI).not.toHaveBeenCalled();
  });

  it("asks a connected user to run a scan first", async () => {
    vi.mocked(getSecurityPosture).mockResolvedValue(posture("NO_DATA"));

    renderAssistant();

    expect(await screen.findByText("Run your first scan")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to dashboard" })).toHaveAttribute(
      "href",
      "/dashboard"
    );
    expect(
      screen.getByPlaceholderText("Connect AWS and run a scan to start chatting")
    ).toBeDisabled();
  });

  it("shows the error with a retry button when the context cannot load", async () => {
    const user = userEvent.setup();

    vi.mocked(getSecurityPosture).mockRejectedValueOnce(
      new ApiError(500, "Server error")
    );

    renderAssistant();

    expect(await screen.findByText("Unable to load the assistant")).toBeInTheDocument();
    expect(screen.getByText("Server error")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /try again/i }));

    expect(await screen.findByText("How can I help secure your cloud?")).toBeInTheDocument();
  });
});

describe("the security context panel", () => {
  it("shows the real numbers from the latest scan", async () => {
    renderAssistant();

    expect(await screen.findByText("6 resources")).toBeInTheDocument();
    expect(screen.getByText("3 findings")).toBeInTheDocument();
    expect(screen.getByText("2 suggestions")).toBeInTheDocument();
    expect(screen.getByText("82/100")).toBeInTheDocument();
  });

  it("says plainly when answers are advisory only", async () => {
    renderAssistant();

    await screen.findByText("How can I help secure your cloud?");

    expect(screen.getByText(/never changes your AWS resources/i)).toBeInTheDocument();
  });
});

describe("asking questions", () => {
  it("sends a suggested question and shows the question and the answer", async () => {
    const user = userEvent.setup();

    renderAssistant();

    await user.click(
      await screen.findByRole("button", { name: CRITICAL_QUESTION })
    );

    expect(chatWithAI).toHaveBeenCalledWith(CRITICAL_QUESTION);
    expect(await screen.findByText("Here is my answer.")).toBeInTheDocument();
    expect(screen.getByText(CRITICAL_QUESTION)).toBeInTheDocument();
  });

  it("sends a typed question with Enter and clears the box", async () => {
    const user = userEvent.setup();

    renderAssistant();

    const input = await screen.findByPlaceholderText(READY_PLACEHOLDER);

    await user.type(input, "Is my S3 bucket safe?{Enter}");

    expect(chatWithAI).toHaveBeenCalledWith("Is my S3 bucket safe?");
    expect(await screen.findByText("Here is my answer.")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("will not send an empty or blank question", async () => {
    const user = userEvent.setup();

    renderAssistant();

    const input = await screen.findByPlaceholderText(READY_PLACEHOLDER);
    const send = screen.getByTitle("Send question");

    expect(send).toBeDisabled();

    await user.type(input, "   ");

    expect(send).toBeDisabled();
    expect(chatWithAI).not.toHaveBeenCalled();
  });

  it("limits a question to 2000 characters", async () => {
    renderAssistant();

    const input = await screen.findByPlaceholderText(READY_PLACEHOLDER);

    expect(input).toHaveAttribute("maxlength", "2000");
  });

  it("shows a thinking message and blocks input while waiting", async () => {
    const user = userEvent.setup();
    let finish: (value: unknown) => void = () => {};

    vi.mocked(chatWithAI).mockReturnValue(
      new Promise((resolve) => {
        finish = resolve;
      })
    );

    renderAssistant();

    const input = await screen.findByPlaceholderText(READY_PLACEHOLDER);

    await user.type(input, "Hello{Enter}");

    expect(await screen.findByText("CloudShield AI is thinking...")).toBeInTheDocument();
    expect(input).toBeDisabled();

    await act(async () => {
      finish({ data: { response: "All done." } });
    });

    expect(await screen.findByText("All done.")).toBeInTheDocument();
    expect(screen.queryByText("CloudShield AI is thinking...")).not.toBeInTheDocument();
    expect(input).toBeEnabled();
  });

  it("clears the conversation", async () => {
    const user = userEvent.setup();

    renderAssistant();

    await user.click(
      await screen.findByRole("button", { name: CRITICAL_QUESTION })
    );
    await screen.findByText("Here is my answer.");

    await user.click(screen.getByRole("button", { name: /clear/i }));

    expect(screen.queryByText("Here is my answer.")).not.toBeInTheDocument();
    expect(screen.getByText("How can I help secure your cloud?")).toBeInTheDocument();
  });
});

describe("rendering answers safely", () => {
  it("shows bold text and bullets without raw markdown", async () => {
    const user = userEvent.setup();

    answerWith("**Public bucket** found.\n* Block public access");

    renderAssistant();

    await user.click(
      await screen.findByRole("button", { name: CRITICAL_QUESTION })
    );

    const bold = await screen.findByText("Public bucket");

    expect(bold.tagName).toBe("STRONG");
    expect(screen.getByText("Block public access")).toBeInTheDocument();
    expect(screen.queryByText(/\*\*/)).not.toBeInTheDocument();
  });

  it("shows HTML in an answer as plain text, never as markup", async () => {
    const user = userEvent.setup();

    answerWith("<img src=x onerror=alert(1)> <script>alert(1)</script>");

    const { container } = renderAssistant();

    await user.click(
      await screen.findByRole("button", { name: CRITICAL_QUESTION })
    );

    expect(await screen.findByText(/<img src=x/)).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("script")).toBeNull();
  });
});

describe("when asking fails", () => {
  it("shows the server's message in the chat and lets the user try again", async () => {
    const user = userEvent.setup();

    vi.mocked(chatWithAI).mockRejectedValueOnce(
      new ApiError(
        429,
        "Too many AI requests. Please wait a minute and try again."
      )
    );

    renderAssistant();

    await user.click(
      await screen.findByRole("button", { name: CRITICAL_QUESTION })
    );

    expect(
      await screen.findByText(
        "Too many AI requests. Please wait a minute and try again."
      )
    ).toBeInTheDocument();

    const input = screen.getByPlaceholderText(READY_PLACEHOLDER);

    expect(input).toBeEnabled();

    await user.type(input, "Try again please{Enter}");

    expect(await screen.findByText("Here is my answer.")).toBeInTheDocument();
  });

  it("shows a plain message for an unexpected failure", async () => {
    const user = userEvent.setup();

    vi.mocked(chatWithAI).mockRejectedValueOnce(new Error("boom internal"));

    renderAssistant();

    await user.click(
      await screen.findByRole("button", { name: CRITICAL_QUESTION })
    );

    expect(
      await screen.findByText("Something went wrong. Please try again.")
    ).toBeInTheDocument();
    expect(screen.queryByText(/boom internal/)).not.toBeInTheDocument();
  });

  it("explains an empty answer instead of showing a blank bubble", async () => {
    const user = userEvent.setup();

    answerWith("   ");

    renderAssistant();

    await user.click(
      await screen.findByRole("button", { name: CRITICAL_QUESTION })
    );

    expect(
      await screen.findByText(
        "The assistant returned an empty answer. Please try again."
      )
    ).toBeInTheDocument();
  });
});
