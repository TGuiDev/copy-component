export function categoryOf(name: string): string {
  const repeated = name.match(/^(.+?)-\1(?:-|$)/);
  if (repeated) return repeated[1];
  return name.replace(/-?\d+[a-z]?$/, "") || name;
}
