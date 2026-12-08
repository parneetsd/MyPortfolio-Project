import { render, screen } from "@testing-library/react";
import Home from "./Home";

test("Home page renders successfully", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 }))
        .toBeInTheDocument();
});