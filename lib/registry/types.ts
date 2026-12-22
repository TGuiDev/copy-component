export type IndexItem = { name: string; title: string; description: string; category: string };
export type CodeFile = { path: string; content: string };
export type RegistryItem = { name: string; title: string; description: string; files: CodeFile[] };
export type ItemResult =
  | { status: "free"; item: RegistryItem }
  | { status: "pro" | "missing" | "limited" | "error" };
export type Resolved = { files: CodeFile[]; npm: string[]; missing: string[] };
