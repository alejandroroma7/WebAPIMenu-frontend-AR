import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import MenuList from "../pages/MenuList.jsx";
import api from "../api/axiosApi";

vi.mock("../api/axiosApi", () => ({
  default: {
    get: vi.fn(),
    delete: vi.fn(),
  },
}));

// simulamos alert y confirm
global.alert = vi.fn();
global.confirm = vi.fn(() => true);

describe("MenuList Integration Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("Load and display menus list", async () => {
    localStorage.setItem("role", "Admin");

    api.get.mockResolvedValueOnce({
      data: [{ id: 1, name: "Sushi", price: 10 }],
    });

    render(
      <MemoryRouter>
        <MenuList />
      </MemoryRouter>
    );

    expect(await screen.findByText("Sushi")).toBeInTheDocument();
  });

  it("Allows delete if user is Admin", async () => {
    localStorage.setItem("role", "Admin");

    api.get.mockResolvedValueOnce({
      data: [{ id: 1, name: "Sushi", price: 10 }],
    });

    api.delete.mockResolvedValueOnce({});

    render(
      <MemoryRouter>
        <MenuList />
      </MemoryRouter>
    );

    await screen.findByText("Sushi");

    const deleteButton = screen.getByText("Delete Menu");

    fireEvent.click(deleteButton);

    expect(api.delete).toHaveBeenCalledWith("/Menus/1");
  });
});
