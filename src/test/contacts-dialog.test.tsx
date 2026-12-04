import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContactsDialog } from "@/components/contacts-dialog";
import { Index } from "@/routes/index";

describe("Запись: окошко с контактами", () => {
  it("показывает телефон и ВКонтакте, когда окошко открыто", () => {
    render(<ContactsDialog open onClose={() => {}} />);

    expect(screen.getByRole("link", { name: /телефон/i })).toHaveAttribute(
      "href",
      "tel:+79515475209",
    );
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

    fireEvent.click(screen.getAllByRole("button", { name: "Записаться" })[0]!);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveTextContent("+7 951 547-52-09");
    expect(dialog).toHaveTextContent("vk.ru/liudmilaexp");
  });

  it("закрывается по Escape", () => {
    render(<Index />);

    fireEvent.click(screen.getAllByRole("button", { name: "Записаться" })[0]!);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
