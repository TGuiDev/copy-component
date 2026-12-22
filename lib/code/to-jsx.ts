import { transform } from "sucrase";

export async function toJsx(tsx: string): Promise<string> {
  const { code } = transform(tsx, {
    transforms: ["typescript", "jsx"], jsxRuntime: "preserve", disableESTransforms: true,
  });
  const [prettier, babel, estree] = await Promise.all([
    import("prettier/standalone"), import("prettier/plugins/babel"), import("prettier/plugins/estree"),
  ]);
  return prettier.format(code, { parser: "babel", plugins: [babel, estree as never] });
}

export const jsxPath = (path: string) => path.replace(/\.tsx$/, ".jsx").replace(/\.ts$/, ".js");
