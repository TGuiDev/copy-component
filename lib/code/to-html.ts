const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function toHtml({ title, body, css, dark }: { title: string; body: string; css: string; dark: boolean }): Promise<string> {
  const doc = `<!doctype html>
<html lang="en"${dark ? ' class="dark"' : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<style>${css.replace(/<\/(?=style)/gi, "<\\/")}</style>
</head>
<body>${body}</body>
</html>`;
  try {
    const [prettier, html, postcss] = await Promise.all([
      import("prettier/standalone"), import("prettier/plugins/html"), import("prettier/plugins/postcss"),
    ]);
    return await prettier.format(doc, { parser: "html", plugins: [html, postcss], printWidth: 110 });
  } catch {
    return doc; // a formatação é cosmética
  }
}
