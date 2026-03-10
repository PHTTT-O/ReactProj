import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Banner from "../src/components/Banner";
import Card from "../src/components/Card";

describe("Card", () => {
  it("Banner contains image and text", () => {
    render(<Card />);
    const cardImages = screen.queryAllByRole("img");
    expect(cardImages).toHaveLength(1);
  });
});
