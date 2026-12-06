import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { ComponentProps } from "react";

// The isolated page tests do not mount a router; keep links navigable here.
vi.mock("@tanstack/react-router", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@tanstack/react-router")>();
  return { ...actual, Link: ({ to, ...props }: ComponentProps<"a"> & { to: string }) => <a href={to} {...props} /> };
});

import { ContactsDialog } from "@/components/contacts-dialog";
import { Index } from "@/routes/index";

describe("Запись: окошко с контактами", () => {
  it("показывает ВКонтакте без телефонной записи, когда окошко открыто", () => {
    render(<ContactsDialog open onClose={() => {}} />);

    expect(screen.queryByRole("link", { name: /телефон/i })).toBeNull();
    expect(screen.getByRole("link", { name: /вконтакте/i })).toHaveAttribute(
      "href",
      "https://m.vk.ru/liudmilaexp",
    );
  });

  it("не показывает контакты, пока окошко закрыто", () => {
    render(<ContactsDialog open={false} onClose={() => {}} />);

    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.queryByRole("link", { name: /вконтакте/i })).toBeNull();
  });

  it("открывается по нажатию «Записаться»", () => {
    render(<Index />);

    expect(screen.queryByRole("dialog")).toBeNull();

    const button = screen.getAllByRole("button", { name: "Записаться" })[0];
    if (!button) throw new Error("Нет кнопки записи");
    fireEvent.click(button);

    const dialog = screen.getByRole("dialog");
    expect(dialog.querySelector('a[href^="tel:"]')).toBeNull();
    expect(dialog).toHaveTextContent("vk.ru/liudmilaexp");
  });

  it("закрывается по Escape", () => {
    render(<Index />);

    const button = screen.getAllByRole("button", { name: "Записаться" })[0];
    if (!button) throw new Error("Нет кнопки записи");
    fireEvent.click(button);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
