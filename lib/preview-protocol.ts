export type RenderRequest = {
  type: "render"; modules: Record<string, string>; entry: string; dark: boolean;
  /** Mostra tudo que dependeria de rolagem, para exportar o HTML. */
  capture?: boolean;
};
export type PreviewMessage =
  | { type: "ready" }
  | { type: "rendered"; html: string; css: string }
  | { type: "error"; message: string };
