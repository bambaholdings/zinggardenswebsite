"use client";

import {
  addFonts,
  addPropertyOverrides,
  createLayoutDependency,
  cx,
  getFontsFromSharedStyle,
  getLoadingLazyAtYPosition,
  Image as Image1,
  Link,
  RichText,
  toResponsiveImage,
  useComponentViewport,
  useFallbackRef,
  useVariantState,
  VariantScope,
  withCodeBoundaryForOverrides,
  withCSS,
  withFX,
} from "@/deframer";
import { motion } from "motion/react";
import * as React from "react";
import { withPlaceDrift } from "@/vendor/place-drift-1";
import * as sharedStyle from "@/vendor/cyset-al-2";

const Image1WithPlaceDrift = withCodeBoundaryForOverrides(Image1, {
  nodeId: "Image1",
  override: withPlaceDrift,
  scopeId: "DiningPlace",
});
const MotionDivWithFX = withFX(motion.div);

const cycleOrder = ["Still", "Drift"];

const serializationHash = "df-dOYJ3";

const variantClassNames = { Still: "framer-v-13mu7oi", Drift: "df-v-1wzu084" };

const transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" } as const;

const animation = {
  opacity: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1.1,
  skewX: 0,
  skewY: 0,
  x: 0,
  y: 0,
};

const transition2 = { delay: 0, duration: 1.2, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const animation1 = {
  opacity: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1.1,
  skewX: 0,
  skewY: 0,
  transition: transition2,
  x: 0,
  y: 0,
} as const;

const getProps = ({ height, id, name1, photo, width, onName1Change, ...props }: any) => ({
  ...props,
  photo: photo ?? {
    pixelHeight: 1333,
    pixelWidth: 2000,
    src: "https://framerusercontent.com/images/Cbnxr38P0xhPOMPoaLLs1XN4I.webp?width=2000&height=1333",
    srcSet:
      "https://framerusercontent.com/images/Cbnxr38P0xhPOMPoaLLs1XN4I.webp?scale-down-to=512&width=2000&height=1333 512w,https://framerusercontent.com/images/Cbnxr38P0xhPOMPoaLLs1XN4I.webp?scale-down-to=1024&width=2000&height=1333 1024w,https://framerusercontent.com/images/Cbnxr38P0xhPOMPoaLLs1XN4I.webp?width=2000&height=1333 2000w",
  },
  name1: name1 ?? "The terrace",
  variant: props.variant ?? "Still",
});

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Still" | "Drift";
  photo?: {
    src: string;
    srcSet?: string;
    alt?: string;
    pixelWidth?: number;
    pixelHeight?: number;
    positionX?: string;
    positionY?: string;
  };
  name1?: string;
  link?: string;
  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;

  // Given by instances, though the component no longer has them (unused).
  name?: any;
}

const Component = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const componentViewport = useComponentViewport();
  const viewportWidth = componentViewport?.width || "100vw";
  const viewportY = componentViewport?.y || 0;

  const { style, className, layoutId, variant, photo, name1, link, ...restProps } = getProps(props);

  const { baseVariant, classNames, gestureHandlers, gestureVariant, variants } = useVariantState({
    cycleOrder,
    defaultVariant: "Still",
    ref: refBinding,
    variant,
    variantClassNames,
  });

  const layoutDependency = createLayoutDependency(props, variants);

  const scopingClassNames = cx(serializationHash, sharedStyle.className);

  return (
    <VariantScope layoutGroup={layoutId ?? defaultLayoutId} animate={variants} transition={transition1}>
      <Link href={link} motionChild nodeId="Still">
        <motion.a
          {...restProps}
          {...gestureHandlers}
          className={`${cx(scopingClassNames, "df-13mu7oi", className, classNames)} df-1ndvqxy`}
          data-name={baseVariant}
          layoutDependency={layoutDependency}
          layoutId="Still"
          ref={refBinding}
          style={style}
        >
          <motion.div
            className="df-hc8r3y"
            data-name="Photo"
            layoutDependency={layoutDependency}
            layoutId="Photo"
            style={{ backgroundColor: "var(--token-d7d4cc)" }}
          >
            <MotionDivWithFX
              __fx_animate={{ transition: transition2 }}
              __fx_animateOnce
              __fx_enter={animation}
              __fx_exit={animation1}
              __fx_styleAppearEffectEnabled
              __fx_threshold={0.2}
              __perspectiveFX={false}
              __smartComponentFX
              __targetOpacity={1}
              className="df-1510eqg"
              data-name="Settle"
              layoutDependency={layoutDependency}
              layoutId="Settle"
            >
              <Image1WithPlaceDrift
                background={{
                  alt: "",
                  fit: "fill",
                  loading: getLoadingLazyAtYPosition(viewportY),
                  pixelHeight: 1333,
                  pixelWidth: 2000,
                  sizes: viewportWidth,
                  ...toResponsiveImage(photo),
                  ...{ positionX: "center", positionY: "center" },
                }}
                className="df-1nawly7"
                data-name="Image"
                layoutDependency={layoutDependency}
                layoutId="Image"
                {...addPropertyOverrides(
                  {
                    Drift: {
                      background: {
                        alt: "",
                        fit: "fill",
                        loading: getLoadingLazyAtYPosition(viewportY - 24),
                        pixelHeight: 1333,
                        pixelWidth: 2000,
                        sizes: viewportWidth,
                        ...toResponsiveImage(photo),
                        ...{ positionX: "center", positionY: "center" },
                      },
                    },
                  },
                  baseVariant,
                  gestureVariant,
                )}
              />
            </MotionDivWithFX>
          </motion.div>
          <motion.figcaption
            className="df-1npubyl"
            data-name="Text"
            layoutDependency={layoutDependency}
            layoutId="Text"
          >
            <RichText
              className="df-asyf11"
              data-name="Name"
              fonts={["Inter"]}
              layoutDependency={layoutDependency}
              layoutId="Name"
              text={name1}
              verticalAlignment="top"
              withExternalLayout
            >
              <>
                <motion.h3
                  className="df-styles-preset-18hcgse"
                  dir="auto"
                  style={{ "--df-text-alignment": "center" }}
                >
                  The terrace
                </motion.h3>
              </>
            </RichText>
          </motion.figcaption>
        </motion.a>
      </Link>
    </VariantScope>
  );
});

const css = [
  ".df-dOYJ3.df-1ndvqxy, .df-dOYJ3 .df-1ndvqxy { display: block; }",
  ".df-dOYJ3.df-13mu7oi { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; text-decoration: none; width: 360px; }",
  ".df-dOYJ3 .df-hc8r3y { aspect-ratio: 0.8 / 1; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; }",
  ".df-dOYJ3 .df-1510eqg, .df-dOYJ3 .df-1nawly7 { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; }",
  ".df-dOYJ3 .df-1npubyl { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }",
  ".df-dOYJ3 .df-asyf11 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }",
  ".df-dOYJ3.df-v-1wzu084 .df-1nawly7 { bottom: -24px; top: -24px; }",
  ...sharedStyle.css,
];

const DiningPlace = withCSS(Component, css, "df-dOYJ3") as typeof Component;
export default DiningPlace;

DiningPlace.displayName = "Dining place";

DiningPlace.defaultProps = { height: 496, width: 360 };

addFonts(
  DiningPlace,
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
