/** Lembra de onde a pessoa abriu um projeto, para o "voltar" levar ao lugar certo. */
const KEY = "projeto-origem";

/** Guarda a origem: o slug do destaque clicado na página inicial, ou nada se veio de /projetos. */
export function rememberOrigin(homeSlug?: string): void {
  try {
    sessionStorage.setItem(KEY, homeSlug ?? "");
  } catch {
    // Sem armazenamento (modo restrito): o voltar segue para /projetos.
  }
}

export function readOrigin(): string {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}
