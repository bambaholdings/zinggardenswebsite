"use client";

import {
  addFonts,
  addPropertyOverrides,
  ComponentViewportProvider,
  createLayoutDependency,
  cx,
  getFonts,
  getFontsFromSharedStyle,
  getLoadingLazyAtYPosition,
  Image as Image1,
  RichText,
  SmartComponentScopedContainer,
  toResponsiveImage,
  useComponentViewport,
  useFallbackRef,
  useVariantState,
  VariantScope,
  withCSS,
  withFX,
  withOptimizedAppearEffect,
} from "@/deframer";
import { motion } from "motion/react";
import * as React from "react";
import HeroName from "@/vendor/hero-name";
import * as sharedStyle from "@/vendor/rsq-yf-umld";

const MotionDivWithFX = withFX(motion.div);
const MotionDivWithFXWithOptimizedAppearEffect = withOptimizedAppearEffect(MotionDivWithFX);
const RichTextWithFX = withFX(RichText);
const RichTextWithFXWithOptimizedAppearEffect = withOptimizedAppearEffect(RichTextWithFX);
const HeroNameFonts = getFonts(HeroName);
const MotionDivWithFX1 = withFX(motion.div);

const cycleOrder = ["Desktop", "Tablet", "Phone"];

const serializationHash = "df-QzVPx";

const variantClassNames = { Tablet: "df-v-ww8pn", Desktop: "framer-v-h3t423", Phone: "df-v-1vr03xb" };

const transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" } as const;

const transition2 = { delay: 0, duration: 1.5, ease: [0.45, 0, 0.55, 1], type: "tween" } as const;

const animation = {
  opacity: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition2,
  x: 0,
  y: 0,
} as const;

const animation1 = {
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

const transition3 = { delay: 0.45, duration: 0.55, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const animation2 = {
  opacity: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition3,
  x: 0,
  y: 0,
} as const;

const animation3 = {
  opacity: 0.001,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  x: 0,
  y: 20,
};

const getProps = ({
  headline,
  height,
  id,
  name1,
  photo,
  shade,
  width,
  onHeadlineChange,
  onName1Change,
  onShadeChange,
  ...props
}: any) => ({
  ...props,
  headline: headline ?? "homelike feel meets a hotel-like stay",
  name1: name1 ?? "BOUTIQUE HOMES",
  shade: shade ?? 0.25,
  variant: props.variant ?? "Desktop",
  photo: photo ?? {
    pixelHeight: 3104,
    pixelWidth: 3060,
    src: "https://framerusercontent.com/images/S6uIBSVISv5AxyDHfqw0laiWCyc.jpg?width=3060&height=3104",
    srcSet:
      "https://framerusercontent.com/images/S6uIBSVISv5AxyDHfqw0laiWCyc.jpg?scale-down-to=1024&width=3060&height=3104 1009w,https://framerusercontent.com/images/S6uIBSVISv5AxyDHfqw0laiWCyc.jpg?scale-down-to=2048&width=3060&height=3104 2018w,https://framerusercontent.com/images/S6uIBSVISv5AxyDHfqw0laiWCyc.jpg?width=3060&height=3104 3060w",
  },
});

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Tablet" | "Phone";
  photo?: {
    src: string;
    srcSet?: string;
    alt?: string;
    pixelWidth?: number;
    pixelHeight?: number;
    positionX?: string;
    positionY?: string;
  };
  headline?: string;
  name1?: string;
  shade?: number;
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

  const { style, className, layoutId, variant, photo, headline, name1, shade, ...restProps } =
    getProps(props);

  const { baseVariant, classNames, gestureHandlers, gestureVariant, variants } = useVariantState({
    cycleOrder,
    defaultVariant: "Desktop",
    ref: refBinding,
    variant,
    variantClassNames,
  });

  const layoutDependency = createLayoutDependency(props, variants);

  const scopingClassNames = cx(serializationHash, sharedStyle.className);

  return (
    <VariantScope layoutGroup={layoutId ?? defaultLayoutId} animate={variants} transition={transition1}>
      <motion.div
        {...restProps}
        {...gestureHandlers}
        className={cx(scopingClassNames, "df-h3t423", className, classNames)}
        data-name={baseVariant}
        layoutDependency={layoutDependency}
        layoutId="Desktop"
        ref={refBinding}
        style={{ backgroundColor: "var(--token-f5f2ee)", ...style }}
      >
        <motion.div
          className="df-1agt00q"
          data-name="Print"
          layoutDependency={layoutDependency}
          layoutId="Print"
          style={{ backgroundColor: "var(--token-1c1713)" }}
        >
          <motion.div
            className="df-19a8fbi"
            data-name="Media"
            layoutDependency={layoutDependency}
            layoutId="Media"
          >
            <MotionDivWithFXWithOptimizedAppearEffect
              __perspectiveFX={false}
              __smartComponentFX
              __targetOpacity={1}
              animate={animation}
              className="df-dioj7c"
              data-appear-id="dioj7c"
              data-name="Zoom"
              initial={animation1}
              layoutDependency={layoutDependency}
              layoutId="Zoom"
              optimized
            >
              <Image1
                background={{
                  alt: "var(--variable-VfmsWO2sg)",
                  fit: "fill",
                  loading: getLoadingLazyAtYPosition(viewportY),
                  pixelHeight: 3104,
                  pixelWidth: 3060,
                  sizes: viewportWidth,
                  ...toResponsiveImage(photo),
                }}
                className="df-1jk3zed"
                data-name="Photo"
                layoutDependency={layoutDependency}
                layoutId="Photo"
                style={{
                  filter: "contrast(1.03) saturate(0.88) sepia(0.06)",
                  WebkitFilter: "contrast(1.03) saturate(0.88) sepia(0.06)",
                }}
              />
            </MotionDivWithFXWithOptimizedAppearEffect>
            <motion.div
              className="df-w8edgi"
              data-name="Shade"
              layoutDependency={layoutDependency}
              layoutId="Shade"
              style={{ backgroundColor: "var(--token-1e160f-60)", opacity: shade }}
            />
            <motion.div
              className="df-19t9dfb"
              data-name="Gradient"
              layoutDependency={layoutDependency}
              layoutId="Gradient"
              style={{
                background:
                  "linear-gradient(180deg, var(--token-1e160f-30) 0%, var(--token-1e160f-0) 30%, var(--token-1e160f-0) 66%, var(--token-1e160f-30) 100%)",
              }}
            />
          </motion.div>
          <motion.div
            className="df-1zf5rp"
            data-name="Frame line"
            layoutDependency={layoutDependency}
            layoutId="Frame line"
          />
          <MotionDivWithFX1
            __fx_adjustPosition={false}
            __fx_offset={0}
            __fx_parallaxTransformEnabled
            __fx_speed={150}
            __perspectiveFX={false}
            __smartComponentFX
            __targetOpacity={1}
            className="df-1dylosj"
            data-name="Stage"
            layoutDependency={layoutDependency}
            layoutId="Stage"
            {...addPropertyOverrides(
              { Tablet: { __fx_speed: 100 }, Phone: { __fx_speed: 100 } },
              baseVariant,
              gestureVariant,
            )}
          >
            <motion.div
              className="df-1qhi20q"
              data-name="Centre"
              layoutDependency={layoutDependency}
              layoutId="Centre"
            >
              <RichTextWithFXWithOptimizedAppearEffect
                __perspectiveFX={false}
                __smartComponentFX
                __targetOpacity={1}
                animate={animation2}
                className="df-xxy853"
                data-appear-id="xxy853"
                data-name="Headline"
                fonts={["Inter"]}
                initial={animation3}
                layoutDependency={layoutDependency}
                layoutId="Headline"
                optimized
                text={headline}
                verticalAlignment="top"
                withExternalLayout
              >
                <>
                  <motion.h1
                    className="df-styles-preset-17zl6fa"
                    dir="auto"
                    style={{ "--df-text-alignment": "center", "--df-text-color": "var(--token-fbf5ec)" }}
                  >
                    Stay a little while longer
                  </motion.h1>
                </>
              </RichTextWithFXWithOptimizedAppearEffect>
            </motion.div>
            <motion.div
              className="df-utdnm3"
              data-name="Foot"
              layoutDependency={layoutDependency}
              layoutId="Foot"
            >
              <ComponentViewportProvider>
                <SmartComponentScopedContainer
                  className="df-tdw2qn-container"
                  data-name="Hero name"
                  isAuthoredByUser
                  layoutDependency={layoutDependency}
                  layoutId="HeroName container"
                  name="Hero name"
                  nodeId="Hero name"
                  rendersWithMotion
                  scopeId="Framed"
                >
                  <HeroName
                    color="var(--token-fbf5ec)"
                    delay={0.3}
                    distance={400}
                    duration={0.9}
                    font={{
                      fontFamily: '"Cormorant Garamond", "Cormorant Garamond Placeholder", serif',
                      fontStyle: "normal",
                      fontWeight: 300,
                      letterSpacing: "0.04em",
                      lineHeight: "0.8em",
                    }}
                    height="100%"
                    id="HeroName"
                    layoutId="HeroName"
                    name="Hero name"
                    rise={110}
                    stagger={0.08}
                    style={{ width: "100%" }}
                    tag="p"
                    text={name1}
                    trigger="load"
                    width="100%"
                  />
                </SmartComponentScopedContainer>
              </ComponentViewportProvider>
            </motion.div>
          </MotionDivWithFX1>
        </motion.div>
      </motion.div>
    </VariantScope>
  );
});

const css = [
  ".df-QzVPx.df-1lp0d89, .df-QzVPx .df-1lp0d89 { display: block; }",
  ".df-QzVPx.df-h3t423 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }",
  ".df-QzVPx .df-1agt00q { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }",
  ".df-QzVPx .df-19a8fbi, .df-QzVPx .df-dioj7c, .df-QzVPx .df-1jk3zed, .df-QzVPx .df-w8edgi, .df-QzVPx .df-19t9dfb { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; }",
  ".df-QzVPx .df-1zf5rp { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: calc(var(--df-viewport-height, 100vh) * 1); justify-content: flex-start; left: 0px; padding: 24px; position: absolute; right: 0px; top: 0px; }",
  ".df-QzVPx .df-1dylosj { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 44px; height: calc(var(--df-viewport-height, 100vh) * 1); justify-content: flex-end; padding: 52px 60px 6px 60px; position: relative; width: 100%; }",
  ".df-QzVPx .df-1qhi20q { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }",
  ".df-QzVPx .df-xxy853 { flex: none; height: auto; max-width: 520px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }",
  ".df-QzVPx .df-utdnm3 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 123px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }",
  ".df-QzVPx .df-tdw2qn-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; }",
  ".df-QzVPx.df-v-ww8pn.df-h3t423 { width: 810px; }",
  ".df-QzVPx.df-v-ww8pn .df-1zf5rp { padding: 20px; }",
  ".df-QzVPx.df-v-ww8pn .df-1dylosj { padding: 46px 40px 28px 40px; }",
  ".df-QzVPx.df-v-ww8pn .df-utdnm3, .df-QzVPx.df-v-1vr03xb .df-utdnm3 { height: min-content; }",
  ".df-QzVPx.df-v-1vr03xb.df-h3t423 { width: 390px; }",
  ".df-QzVPx.df-v-1vr03xb .df-1zf5rp { padding: 10px; }",
  ".df-QzVPx.df-v-1vr03xb .df-1dylosj { padding: 38px 24px 20px 24px; }",
  ...sharedStyle.css,
];

const Framed = withCSS(Component, css, "df-QzVPx") as typeof Component;
export default Framed;

Framed.displayName = "Framed";

Framed.defaultProps = { height: 800, width: 1200 };

addFonts(
  Framed,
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
        {
          cssFamilyName: "Cormorant Garamond",
          source: "google",
          style: "normal",
          uiFamilyName: "Cormorant Garamond",
          url: "https://fonts.gstatic.com/s/cormorantgaramond/v21/co3umX5slCNuHLi8bLeY9MK7whWMhyjypVO7abI26QOD_qE6GnbEi_s4Mfs.woff2",
          weight: "300",
        },
      ],
    },
    ...HeroNameFonts,
    ...getFontsFromSharedStyle(sharedStyle.fonts),
  ],
  { supportsExplicitInterCodegen: true },
);
