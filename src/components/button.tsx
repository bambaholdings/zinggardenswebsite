"use client";

import {
  addFonts,
  addPropertyOverrides,
  createLayoutDependency,
  cx,
  getFontsFromSharedStyle,
  Link,
  RichText,
  useActiveVariantCallback,
  useFallbackRef,
  useVariantState,
  VariantScope,
  withCodeBoundaryForOverrides,
  withCSS,
} from "@/deframer";
import { motion } from "motion/react";
import * as React from "react";
import { withUnderlineDraw } from "@/vendor/button-underline";
import * as sharedStyle from "@/vendor/y5g-rj0-b-rg";

const MotionDivWithUnderlineDraw = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withUnderlineDraw,
  scopeId: "Button",
});

const enabledGestures = { Default: { hover: true } };

const serializationHash = "df-nhiEE";

const variantClassNames = { Default: "framer-v-16pz6iq" };

const transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" } as const;

const getProps = ({ color, height, id, label, width, onLabelChange, ...props }: any) => ({
  ...props,
  label: label ?? "Book a room",
  color: color ?? props.kTtpR5ASY ?? "var(--token-1c1713-alt)",
});

export interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  label?: string;
  link?: string;
  color?: string;
  click?: any;
  variant?: string;

  // Props passed by their original id.
  kTtpR5ASY?: unknown;

  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;

  // Given by instances, though the component no longer has them (unused).
  name?: any;
}

const Component = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const { style, className, layoutId, variant, label, link, color, click, ...restProps } = getProps(props);

  const { baseVariant, classNames, gestureHandlers, gestureVariant, setGestureState, variants } =
    useVariantState({
      defaultVariant: "Default",
      enabledGestures,
      ref: refBinding,
      variant,
      variantClassNames,
    });

  const layoutDependency = createLayoutDependency(props, variants);

  const { activeVariantCallback } = useActiveVariantCallback(baseVariant);

  const onTapDefaultValue = activeVariantCallback(async (...args) => {
    setGestureState({ isPressed: false });
    if (click) {
      const res = await click(...args);
      if (res === false) return false;
    }
  });

  const scopingClassNames = cx(serializationHash, sharedStyle.className);

  return (
    <VariantScope layoutGroup={layoutId ?? defaultLayoutId} animate={variants} transition={transition1}>
      <Link href={link} motionChild nodeId="Default">
        <motion.a
          {...restProps}
          {...gestureHandlers}
          className={`${cx(scopingClassNames, "df-16pz6iq", className, classNames)} df-avwaq6`}
          data-name="Default"
          data-highlight
          data-reset="button"
          layoutDependency={layoutDependency}
          layoutId="Default"
          onTap={onTapDefaultValue}
          ref={refBinding}
          style={style}
          {...addPropertyOverrides(
            { "Default-hover": { "data-name": undefined } },
            baseVariant,
            gestureVariant,
          )}
        >
          <RichText
            className="df-18pia62"
            data-name="Label"
            fonts={["Inter"]}
            layoutDependency={layoutDependency}
            layoutId="Label"
            style={{ "--color-2": color }}
            text={label}
            verticalAlignment="top"
            withExternalLayout
          >
            <>
              <motion.p
                className="df-styles-preset-1jmd83m"
                dir="auto"
                style={{ "--df-text-alignment": "start", "--df-text-color": "var(--color-2)" }}
              >
                Book a room
              </motion.p>
            </>
          </RichText>
          <MotionDivWithUnderlineDraw
            className="df-1k3aja1"
            data-name="Underline"
            layoutDependency={layoutDependency}
            layoutId="Underline"
            style={{ backgroundColor: color }}
          />
        </motion.a>
      </Link>
    </VariantScope>
  );
});

const css = [
  ".df-nhiEE.df-avwaq6, .df-nhiEE .df-avwaq6 { display: block; }",
  ".df-nhiEE.df-16pz6iq { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px 0px 4px 0px; position: relative; text-decoration: none; width: min-content; }",
  ".df-nhiEE .df-18pia62 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }",
  ".df-nhiEE .df-1k3aja1 { bottom: 0px; flex: none; height: 1px; left: 0px; pointer-events: none; position: absolute; right: 0px; }",
  ...sharedStyle.css,
];

const Button = withCSS(Component, css, "df-nhiEE") as typeof Component;
export default Button;

Button.displayName = "Button";

Button.defaultProps = { height: 26, width: 97 };

addFonts(
  Button,
  [
    {
      explicitInter: true,
      fonts: [
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2",
          weight: "400",
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2",
          weight: "400",
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2",
          weight: "400",
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2",
          weight: "400",
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange:
            "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2",
          weight: "400",
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange:
            "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2",
          weight: "400",
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange:
            "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2",
          weight: "400",
        },
      ],
    },
    ...getFontsFromSharedStyle(sharedStyle.fonts),
  ],
  { supportsExplicitInterCodegen: true },
);
