import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DeadlineTracker } from "@/components/DeadlineTracker";
import { ScholarshipBoard } from "@/components/ScholarshipBoard";

describe("Student portal interactions", () => {
  it("moves a task into the completed filter when it is checked", () => {
    render(<DeadlineTracker />);

    const taskCheckbox = screen.getByRole("checkbox", {
      name: "Tandai selesai: Analisis SWOT perusahaan pilihan",
    });
    fireEvent.click(taskCheckbox);

    expect(taskCheckbox).toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: "Selesai", exact: true }));

    expect(screen.getByText("Analisis SWOT perusahaan pilihan")).toBeInTheDocument();
    expect(screen.queryByText("Essay: tantangan bisnis digital")).not.toBeInTheDocument();
  });

  it("lets students bookmark a scholarship and open its details", () => {
    render(<ScholarshipBoard />);

    const bookmarkButton = screen.getByRole("button", { name: "Simpan Jababeka Scholarship" });
    fireEvent.click(bookmarkButton);
    expect(bookmarkButton).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: "Lihat detail PresUniv Merit" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText(/Syarat IPK minimum pendaftaran/i)).toBeInTheDocument();
  });
});