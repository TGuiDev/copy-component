/** Desliga JSX e HTML para itens do Shadcnblocks, caso a licença deles exija. Originais não são afetados. */
export const DERIVED_FORMATS = process.env.NEXT_PUBLIC_DERIVED_FORMATS !== "false";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** Caminho de um arquivo público; o Next só acrescenta o prefixo sozinho em links. */
export const asset = (path: string) => `${BASE_PATH}${path}`;
