// The original runtime's lazy module cache: at startup it imports every
// <link rel="modulepreload" data-lazy="<hash>"> so a lazy component renders without
// waiting. A converted project's bundler emits no such links; then this does nothing.

const lazyModulesCache = new Map<string, unknown>();

export function initLazyModulesCache(): void {
  if (typeof document === "undefined") return;
  for (const link of document.querySelectorAll('[rel="modulepreload"][data-lazy]')) {
    const hash = link.getAttribute("data-lazy");
    const url = link.getAttribute("href");
    if (!hash || !url || lazyModulesCache.has(hash)) continue;
    const promise = import(/* webpackIgnore: true */ /* @vite-ignore */ url).then(
      (module) => (lazyModulesCache.set(hash, module), module),
      (error) => {
        lazyModulesCache.delete(hash);
        console.warn(`Failed to preload lazy module from ${url}`, error);
      },
    );
    lazyModulesCache.set(hash, promise);
  }
}
