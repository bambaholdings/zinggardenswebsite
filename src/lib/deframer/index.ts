// Public surface of the kit (deframer): everything generated modules import from
// the runtime package they were built for. The motion library's API (motion/react) is re-exported because the
// original runtime re-exports it (motion, animate, useInView, MotionValue, ...). Kit modules must not export
// names that motion also exports (ambiguous star exports vanish).

export * from "motion/react";
export * from "./styles";
export * from "./text-css";
export * from "./lazy-modules";
export * from "./route";
export * from "./component";
export * from "./effects";
export * from "./content";
export * from "./cms";
// Legacy data stores (Data, ObservableObject, DataObserver, createData, WithOverride).
export * from "./data";
// Legacy layout components (Scroll, Page).
export * from "./legacy";
export * from "./forms";
export * from "./fonts";
export * from "./overlay";
export * from "./types";
export * from "./shader";
export * from "./extras";
export * from "./error-placeholder";
export * from "./hydration";
export * from "./waapi-hydration";
export { HydratedSvgPath } from "./svg-path";
export { HydratedSvgLine } from "./svg-line";
// For the JSX transform's createElement fallback (see jsx-runtime.ts).
export { createElement } from "./jsx-runtime";
export * from "./page";
// Helpers the original runtime's code generator repeats in every module (one shared copy).
export * from "./generated";
// Names newer motion versions also export (framer-motion 13.5: types of the same names): a star
// export of both is ambiguous, and an ambiguous name is no export at all. Named here: the kit's
// runtime values, motion's MotionStyle (what pruned indexes already resolve to).
export { Color } from "./content";
export type { MotionStyle } from "motion/react";
export { Transition, Variants } from "./generated";
