import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";
import { useFetchDocuments } from "../../hooks/useFetchDocuments";

jest.mock("../../hooks/useFetchDocuments", () => ({
  useFetchDocuments: jest.fn(),
}));

const posts = [
  {
    id: "prayer-post",
    title: "Uma oração para o dia",
    createdBy: "Maria",
    body: "Uma breve reflexão para acompanhar a oração diária.",
    image: "",
    tagsArray: ["orações"],
    createdAt: new Date("2026-01-01T12:00:00.000Z"),
  },
  {
    id: "saints-post",
    title: "Conheça a vida dos santos",
    createdBy: "João",
    body: "Histórias de fé que inspiram a comunidade.",
    image: "",
    tagsArray: ["santos"],
    createdAt: new Date("2026-01-02T12:00:00.000Z"),
  },
];

beforeEach(() => {
  useFetchDocuments.mockReturnValue({ documents: posts, loading: false });
});

test("filtra publicações por tema e permite voltar a todos", () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );

  expect(
    screen.getAllByRole("link", { name: /Abrir publicação:/ })
  ).toHaveLength(2);

  fireEvent.click(screen.getByRole("button", { name: "orações" }));

  expect(
    screen.getAllByRole("link", { name: /Abrir publicação:/ })
  ).toHaveLength(1);
  expect(
    screen.getByRole("link", { name: "Abrir publicação: Uma oração para o dia" })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Todos" }));
  expect(
    screen.getAllByRole("link", { name: /Abrir publicação:/ })
  ).toHaveLength(2);
});

test("mostra uma identidade visual quando uma imagem falta ou falha", () => {
  useFetchDocuments.mockReturnValue({
    documents: [posts[0], { ...posts[1], image: "broken-image-url" }],
    loading: false,
  });

  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );

  expect(screen.getAllByText("Imagem indisponível")).toHaveLength(1);
  fireEvent.error(
    screen
      .getByRole("link", { name: "Abrir publicação: Conheça a vida dos santos" })
      .querySelector("img")
  );
  expect(screen.getAllByText("Imagem indisponível")).toHaveLength(2);
});
