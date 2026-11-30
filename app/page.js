import { Suspense } from "react";
import { connection } from "next/server";
import Confete from "./confete";

const URL_TOTAL_CONTEUDOS =
  "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new";

const TIMEOUT_MS = 3000;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(URL_TOTAL_CONTEUDOS, {
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  await connection();
  const total = await buscarTotalDeConteudos();

  if (total === null) {
    return "Não foi possível carregar o total de conteúdos publicados no TabNews.";
  }

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </>
  );
}

export default function Home() {
  return (
    <main>
      <Confete />
      <h1>🚧 Em Construção 🚧</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <p className="total">
        <Suspense fallback="Carregando total de conteúdos…">
          <TotalDeConteudos />
        </Suspense>
      </p>
      <a href="https://www.tabnews.com.br">Acesse o TabNews oficial</a>
    </main>
  );
}
