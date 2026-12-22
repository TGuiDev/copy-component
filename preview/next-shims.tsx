import type { ComponentProps } from "react";

export function Link({ href, prefetch, replace, scroll, ...props }: any) {
  return <a href={typeof href === "string" ? href : href?.pathname} {...props} />;
}
export function Image({ src, fill, priority, quality, loader, placeholder, blurDataURL, unoptimized, style, ...props }: any) {
  const cover: ComponentProps<"img">["style"] = fill ? { position: "absolute", inset: 0, width: "100%", height: "100%" } : {};
  return <img src={typeof src === "string" ? src : src?.src} style={{ ...cover, ...style }} {...props} />;
}
const nothing = () => {};
export const navigation = {
  useRouter: () => ({ push: nothing, replace: nothing, back: nothing, forward: nothing, refresh: nothing, prefetch: nothing }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
};
