"use client";

import styles from "./x.module.css";
import { cx, IconSvg, useSVGTemplate } from "@/deframer";
import * as React from "react";

const svg =
  '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 1.5 16.5 C 0.672 16.5 0 15.828 0 15 L 0 1.5 C 0 0.672 0.672 0 1.5 0 L 15 0 C 15.828 0 16.5 0.672 16.5 1.5 L 16.5 15 C 16.5 15.828 15.828 16.5 15 16.5 Z" fill-opacity="var(--fill-opacity, 0)" fill="var(--color, rgb(0, 0, 0))" height="16.5px" id="LjE0Ycn76" transform="translate(3.75 3.75)" width="16.5px"/><path d="M 13.5 0 L 0 13.5" fill="var(--color, rgb(0, 0, 0))" height="13.5px" id="oSDwjLCvX" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--stroke-width, 1.5)" stroke="var(--color, rgb(0, 0, 0))" transform="translate(5.25 5.25)" width="13.5px"/><path d="M 13.5 13.5 L 0 0" fill="var(--color, rgb(0, 0, 0))" height="13.5px" id="H9XwXWiXU" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--stroke-width, 1.5)" stroke="var(--color, rgb(0, 0, 0))" transform="translate(5.25 5.25)" width="13.5px"/></svg>';
const getProps = ({ alpha, color, height, id, width, width1, ...props }: any) => ({
  ...props,
  color: color ?? "rgb(0, 0, 0)",
  width1: width1 ?? 1.5,
  alpha: alpha ?? 0,
});
interface Props extends Omit<React.HTMLAttributes<SVGSVGElement>, "color" | "width1" | "alpha"> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  color?: string | boolean;
  width1?: number | boolean;
  alpha?: number | boolean;
  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;

  // Motion props of an animated icon.
  animated?: boolean;
  layoutDependency?: unknown;
  animate?: unknown;
  initial?: unknown;
  exit?: unknown;
  transition?: unknown;
  variants?: unknown;
  [gesture: `while${string}`]: unknown;
}
const X: React.ComponentType<Props> = React.forwardRef<SVGSVGElement, Props>(function (props, ref) {
  const { style, className, layoutId, variant, color, width1, alpha, ...restProps } = getProps(props);
  const href = useSVGTemplate("2202960551", svg);
  return (
    <IconSvg
      {...restProps}
      className={cx(styles.x, className)}
      layoutId={layoutId}
      ref={ref}
      role="presentation"
      style={{ "--fill-opacity": alpha, "--color": color, "--stroke-width": width1, ...style }}
      viewBox="0 0 24 24"
    >
      <use href={href} />
    </IconSvg>
  );
});
X.displayName = "X";
export default X;
