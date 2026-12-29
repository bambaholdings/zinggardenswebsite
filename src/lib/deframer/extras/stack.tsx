"use client";

// Legacy <Stack>: a Frame whose inner `data-stack-content-wrapper` is a
// flexbox laying the children out (direction / distribution / alignment / gap).
// Old smart components still render it; the base CSS styles the attributes.

import { forwardRef, type CSSProperties } from "react";
import { motion } from "motion/react";
import { Frame } from "../content-frame";

type Direction = "horizontal" | "vertical" | "row" | "column" | "row-reverse" | "column-reverse";
type Distribution = "start" | "center" | "end" | "space-between" | "space-around" | "space-evenly";

const flexDirection = (direction: Direction) => (direction === "vertical" ? "column" : direction === "horizontal" ? "row" : direction);
const flexAlignment = (value: string) => (value === "start" ? "flex-start" : value === "end" ? "flex-end" : value);
/** Native gap only applies along the main axis when items are packed (not spread). */
const gapFitsMainAxis = (justify: string) => !["space-between", "space-around", "space-evenly", "stretch"].includes(justify);

const paddingProps = ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"] as const;

function paddingString(props: Record<string, any>): string | undefined {
  const hasPerSide = paddingProps.some((key) => typeof props[key] === "number");
  if (!hasPerSide && !props.padding) return undefined;
  const base = typeof props.padding === "number" ? props.padding : 0;
  const [top, right, bottom, left] = paddingProps.map((key) => (typeof props[key] === "number" ? props[key] : base));
  return `${top}px ${right}px ${bottom}px ${left}px`;
}

export const Stack = forwardRef<HTMLElement, any>(function Stack(
  {
    as = "div",
    direction = "vertical",
    distribution = "start",
    alignment = "center",
    gap = 10,
    wrap = false,
    useFlexboxGap: _useFlexboxGap,
    children,
    style,
    className,
    willChangeTransform,
    __fromCodeComponentNode,
    parentSize: _parentSize,
    __contentWrapperStyle,
    ...frameProps
  },
  ref,
) {
  const fromCanvasComponent = !!frameProps.__fromCanvasComponent;
  const justifyContent = flexAlignment(distribution as Distribution);
  const alignItems = flexAlignment(alignment);
  const direction_ = flexDirection(direction as Direction);
  const gapEnabled = !!gap && (wrap || gapFitsMainAxis(justifyContent));
  const isAuto = (type: unknown, size: unknown) => (type ?? (size === "auto" ? 2 : 0)) === 2;

  if (__fromCodeComponentNode && frameProps.width === undefined && frameProps.height === undefined) {
    frameProps.width = "100%";
    frameProps.height = "100%";
  }

  const wrapper: Record<string, unknown> = {
    display: "flex",
    flexDirection: direction_,
    flexWrap: wrap ? "wrap" : "nowrap",
    justifyContent,
    alignItems,
    alignContent: alignItems,
    padding: paddingString(frameProps),
    ...__contentWrapperStyle,
  };
  if (gapEnabled) {
    const mainAxis = gapFitsMainAxis(justifyContent);
    if (mainAxis || direction !== "horizontal") wrapper["--stack-native-column-gap"] = `${gap}px`;
    if (mainAxis || direction !== "vertical") wrapper["--stack-native-row-gap"] = `${gap}px`;
  }
  wrapper.width ??= isAuto(frameProps.widthType, frameProps.width) ? "min-content" : "100%";
  wrapper.height ??= isAuto(frameProps.heightType, frameProps.height) ? "min-content" : "100%";
  if (fromCanvasComponent) {
    if (style?.width) wrapper.width = style.width;
    if (style?.height) wrapper.height = style.height;
  }
  for (const key of ["padding", ...paddingProps]) delete frameProps[key];

  const frameStyle: CSSProperties = { ...style };
  if (willChangeTransform) frameStyle.willChange = "transform";
  return (
    <Frame
      as={as}
      background={fromCanvasComponent ? undefined : "none"}
      {...frameProps}
      ref={ref}
      componentType="Stack"
      data-generated={fromCanvasComponent ? true : undefined}
      style={frameStyle}
      className={className}
      layoutScroll
    >
      <motion.div
        data-stack-content-wrapper
        data-stack-direction-reverse={direction_.endsWith("-reverse")}
        data-stack-gap-enabled={gapEnabled}
        style={wrapper as CSSProperties}
      >
        {children}
      </motion.div>
    </Frame>
  );
});
