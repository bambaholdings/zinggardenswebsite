"use client";

import "@/styles/fonts/inter.css";
import "@/styles/fonts/hanken-grotesk.css";
import "@/styles/fonts/newsreader.css";
import styles from "./home.module.css";
import {
  addFonts,
  addImageAlt,
  asPage,
  ComponentViewportProvider,
  Container,
  cx,
  forwardLoader,
  GeneratedComponentContext,
  getFonts,
  getLoadingLazyAtYPosition,
  getRootLayoutProp,
  HTMLStyle,
  Image as Image1,
  inBrowser,
  matchVariant,
  PropertyOverrides,
  ResolveLinks,
  RichText,
  runTasksWithYield,
  useComponentViewport,
  useCustomCursors,
  useFallbackRef,
  useHydratedBreakpointVariants,
  withFonts,
  withFX,
} from "@/deframer";
import { LayoutGroup, motion, MotionConfigContext } from "motion/react";
import * as React from "react";
import Button from "@/components/button";
import Break from "@/components/break";
import DaysFrame from "@/components/days-frame";
import Framed from "@/components/framed";
import Meal from "@/components/meal";
import GettingHere from "@/components/getting-here";
import WindowPanes from "@/code/window-panes";
import * as caption from "@/styles/text/caption";
import * as h2 from "@/styles/text/h2";
import * as lead from "@/styles/text/lead";
import * as body1 from "@/styles/text/body-1";

const FramedFonts = getFonts(Framed);
const Image1WithFX = withFX(Image1);
const MotionDivWithFX = withFX(motion.div);
const RichTextWithFX = withFX(RichText);
const ButtonFonts = getFonts(Button);
const MotionFigcaptionWithFX = withFX(motion.figcaption);

const breakpoints = {
  Phone: "(max-width: 809.98px)",
  Tablet: "(min-width: 810px) and (max-width: 1199.98px)",
  Desktop: "(min-width: 1200px)",
} as const;

/** Classes that hide a layer at a breakpoint (the kit styles them per media query). */
const hiddenClassNames = { Phone: "hidden-phone", Tablet: "hidden-tablet", Desktop: "hidden-desktop" };

const animation = { opacity: 0.001, rotate: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 12 };

const transition1 = { delay: 0.03, duration: 0.7, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const textEffect = {
  effect: animation,
  repeat: false,
  threshold: 0.6,
  tokenization: "word",
  transition: transition1,
  trigger: "onInView",
  type: "appear",
} as const;

const animation1 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  x: 0,
  y: 0,
};

const transition2 = { delay: 0.7, duration: 1.2, ease: [0.33, 1, 0.68, 1], type: "tween" } as const;

const animation2 = {
  opacity: 0,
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

const transition3 = { delay: 0.35, duration: 1.2, ease: [0.33, 1, 0.68, 1], type: "tween" } as const;

const animation3 = {
  opacity: 0,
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

const transition4 = { delay: 0, duration: 1.2, ease: [0.33, 1, 0.68, 1], type: "tween" } as const;

const animation4 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition4,
  x: 0,
  y: 0,
} as const;

const animation5 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  x: 0,
  y: 16,
};

const transition5 = { delay: 0.1, duration: 0.6, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const animation6 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition5,
  x: 0,
  y: 16,
} as const;

const transition6 = { delay: 0.2, duration: 0.6, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const animation7 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition6,
  x: 0,
  y: 16,
} as const;

const animation8 = { opacity: 0.001, rotate: 0, scale: 1, skewX: 0, skewY: 5, x: 0, y: 40 };

const transition7 = { delay: 0.12, duration: 0.9, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const textEffect1 = {
  effect: animation8,
  repeat: false,
  threshold: 0.9,
  tokenization: "word",
  transition: transition7,
  trigger: "onInView",
  type: "appear",
} as const;

const animation9 = { opacity: 0.001, rotate: 0, scale: 1, skewX: 0, skewY: 3, x: 0, y: 16 };

const transition8 = { delay: 0.08, duration: 0.9, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const textEffect2 = {
  effect: animation9,
  repeat: false,
  threshold: 0.9,
  tokenization: "word",
  transition: transition8,
  trigger: "onInView",
  type: "appear",
} as const;

const animation10 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  x: 0,
  y: 24,
};

const transition9 = { delay: 0.12, duration: 0.8, ease: [0.33, 1, 0.68, 1], type: "tween" } as const;

const animation11 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition9,
  x: 0,
  y: 24,
} as const;

const animation12 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition5,
  x: 0,
  y: 24,
} as const;

const animation13 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition6,
  x: 0,
  y: 24,
} as const;

const transition10 = { delay: 0.3, duration: 0.6, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const animation14 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition10,
  x: 0,
  y: 24,
} as const;

const animation15 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1.1,
  skewX: 0,
  skewY: 0,
  x: 0,
  y: 0,
};

const animation16 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1.1,
  skewX: 0,
  skewY: 0,
  transition: transition4,
  x: 0,
  y: 0,
} as const;

const transition11 = { delay: 0.4, duration: 0.6, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const animation17 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition11,
  x: 0,
  y: 16,
} as const;

const getProps = ({ height, id, width, ...props }: any) => ({
  ...props,
  variant: props.variant ?? "Desktop",
});

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Phone" | "Tablet";
  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

const Component = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const componentViewport = useComponentViewport();
  const viewportWidth = componentViewport?.width || "100vw";
  const viewportY = componentViewport?.y || 0;

  const { style, className, layoutId, variant, ...restProps } = getProps(props);

  const [baseVariant] = useHydratedBreakpointVariants(variant, breakpoints, false, hiddenClassNames);

  const scopingClassNames = cx(styles.page, h2.className, lead.className, caption.className, body1.className);

  const hasLayoutTemplate = React.useContext(GeneratedComponentContext)?.isLayoutTemplate;

  const hasInheritedFlowEffect = Boolean(
    (React.useContext(MotionConfigContext)?.transition as { layout?: unknown } | undefined)?.layout,
  );

  const motionLayout = getRootLayoutProp(hasLayoutTemplate, hasInheritedFlowEffect);

  const ref1 = React.useRef<HTMLElement>(null);

  const isDisplayed = () => {
    if (!inBrowser()) return true;
    if (baseVariant === "Phone") return false;
    return true;
  };

  const ref2 = React.useRef<HTMLElement>(null);

  const ref3 = React.useRef<HTMLElement>(null);

  const ref4 = React.useRef<HTMLDivElement>(null);

  const ref5 = React.useRef<HTMLDivElement>(null);

  const ref6 = React.useRef<HTMLElement>(null);

  const componentScopeId = "augiA20Il";

  useCustomCursors({});

  return (
    <GeneratedComponentContext.Provider
      value={{
        activeVariantId: baseVariant,
        humanReadableVariantMap: { Desktop: "Desktop", Phone: "Phone", Tablet: "Tablet" },
        primaryVariantId: "Desktop",
        hiddenClassNames,
      }}
    >
      <LayoutGroup id={layoutId ?? componentScopeId}>
        <HTMLStyle value="html body { background: rgb(255, 255, 255); }" />
        <motion.div
          {...restProps}
          className={cx(scopingClassNames, styles.root, className)}
          ref={refBinding}
          style={style}
        >
          <motion.main className={styles.main} data-name="Main" layout={motionLayout}>
            <section className={styles.hero} data-name="Hero">
              <ComponentViewportProvider height={800} width={viewportWidth} y={viewportY}>
                <Container className={styles.heroFramed} data-name="Hero framed" name="Hero framed">
                  <PropertyOverrides
                    breakpoint={baseVariant}
                    overrides={{
                      Phone: { variant: matchVariant("Phone") },
                      Tablet: { variant: matchVariant("Tablet") },
                    }}
                  >
                    <Framed
                      headline="Where home-like feel meets a hotel-like stay"
                      name1="BOUTIQUE HOMES"
                      height="100%"
                      name="Hero framed"
                      shade={0.6}
                      style={{ width: "100%" }}
                      variant={matchVariant("Desktop")}
                      width="100%"
                      photo={addImageAlt(
                        {
                          pixelHeight: 3073,
                          pixelWidth: 3060,
                          positionX: "46.7%",
                          positionY: "42.9%",
                          src: "https://framerusercontent.com/images/UIqG2I5W69GPuff5J5mhKJSeek.jpg?width=3060&height=3073",
                          srcSet:
                            "https://framerusercontent.com/images/UIqG2I5W69GPuff5J5mhKJSeek.jpg?scale-down-to=1024&width=3060&height=3073 1019w,https://framerusercontent.com/images/UIqG2I5W69GPuff5J5mhKJSeek.jpg?scale-down-to=2048&width=3060&height=3073 2039w,https://framerusercontent.com/images/UIqG2I5W69GPuff5J5mhKJSeek.jpg?width=3060&height=3073 3060w",
                        },
                        "Zing Gardens boutique apartment with swimming pool and garden view in Mombasa",
                      )}
                    />
                  </PropertyOverrides>
                </Container>
              </ComponentViewportProvider>
            </section>
            <section className={styles.welcome} data-name="Welcome" id="welcome" ref={ref1}>
              <div className={styles.welcomeContent} data-name="Content">
                <RichText
                  className={styles.statement}
                  data-name="Statement"
                  effect={textEffect}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <h2 className="text-h2" dir="auto" style={{ "--df-text-alignment": "center" }}>
                      {"Welcome to Zing Gardens,  "}
                      <br />
                      where residences open onto lush lawns and mediterranean courtyards.
                    </h2>
                  </>
                </RichText>
                <div className={styles.facade} data-name="Facade">
                  {isDisplayed() && (
                    <MotionDivWithFX
                      __fx_animate={{ transition: transition2 }}
                      __fx_animateOnce
                      __fx_enter={animation1}
                      __fx_exit={animation2}
                      __fx_styleAppearEffectEnabled
                      __fx_threshold={0.2}
                      __perspectiveFX={false}
                      __targetOpacity={1}
                      className={cx(styles.pool, "hidden-phone")}
                      data-name="Pool"
                    >
                      <PropertyOverrides
                        breakpoint={baseVariant}
                        overrides={{
                          Tablet: {
                            background: {
                              alt: "Three-story cream boutique apartment building framed by flowering bougainvillea and trees at Zing Gardens, Mombasa",
                              fit: "fill",
                              intrinsicHeight: 2240,
                              intrinsicWidth: 1790,
                              loading: getLoadingLazyAtYPosition(viewportY + 930.6),
                              pixelHeight: 2240,
                              pixelWidth: 1790,
                              sizes: `max((min(${viewportWidth} - 80px, 1440px) * 1.19 - 64px) / 5.8556, 1px)`,
                              src: "https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?width=1790&height=2240",
                              srcSet:
                                "https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?scale-down-to=1024&width=1790&height=2240 818w,https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?scale-down-to=2048&width=1790&height=2240 1636w,https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?width=1790&height=2240 1790w",
                            },
                          },
                        }}
                      >
                        <Image1WithFX
                          __fx_adjustPosition={false}
                          __fx_offset={0}
                          __fx_parallaxTransformEnabled
                          __fx_speed={94}
                          __perspectiveFX={false}
                          __targetOpacity={1}
                          background={{
                            alt: "Three-story cream boutique apartment building framed by flowering bougainvillea and trees at Zing Gardens, Mombasa",
                            fit: "fill",
                            intrinsicHeight: 2240,
                            intrinsicWidth: 1790,
                            loading: getLoadingLazyAtYPosition(viewportY + 984.6),
                            pixelHeight: 2240,
                            pixelWidth: 1790,
                            sizes: `max((min(${viewportWidth} - 80px, 1440px) * 1.19 - 96px) / 5.8556, 1px)`,
                            src: "https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?width=1790&height=2240",
                            srcSet:
                              "https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?scale-down-to=1024&width=1790&height=2240 818w,https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?scale-down-to=2048&width=1790&height=2240 1636w,https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?width=1790&height=2240 1790w",
                          }}
                          className={styles.poolImage}
                          data-name="Image"
                        />
                      </PropertyOverrides>
                    </MotionDivWithFX>
                  )}
                  <MotionDivWithFX
                    __fx_animate={{ transition: transition3 }}
                    __fx_animateOnce
                    __fx_enter={animation1}
                    __fx_exit={animation3}
                    __fx_styleAppearEffectEnabled
                    __fx_threshold={0.2}
                    __perspectiveFX={false}
                    __targetOpacity={1}
                    className={styles.room}
                    data-name="Room"
                  >
                    <PropertyOverrides
                      breakpoint={baseVariant}
                      overrides={{
                        Phone: {
                          background: {
                            alt: "Stone patio terrace with white outdoor seating under an orange umbrella surrounded by garden greenery at Zing Gardens",
                            fit: "fill",
                            intrinsicHeight: 768,
                            intrinsicWidth: 576,
                            loading: getLoadingLazyAtYPosition(viewportY + 870.6),
                            pixelHeight: 768,
                            pixelWidth: 576,
                            sizes: `max((min(${viewportWidth} - 40px, 1440px) * 1.33 - 20px) / 3.3529, 1px)`,
                            src: "https://framerusercontent.com/images/StmB3ZjBvsPKUYigF3OwTWH14.jpg?width=576&height=768",
                            srcSet:
                              "https://framerusercontent.com/images/StmB3ZjBvsPKUYigF3OwTWH14.jpg?width=576&height=768 576w",
                          },
                        },
                        Tablet: {
                          background: {
                            alt: "Stone patio terrace with white outdoor seating under an orange umbrella surrounded by garden greenery at Zing Gardens",
                            fit: "fill",
                            intrinsicHeight: 768,
                            intrinsicWidth: 576,
                            loading: getLoadingLazyAtYPosition(viewportY + 920.6),
                            pixelHeight: 768,
                            pixelWidth: 576,
                            sizes: `max((min(${viewportWidth} - 80px, 1440px) * 1.19 - 64px) / 5.0673, 1px)`,
                            src: "https://framerusercontent.com/images/StmB3ZjBvsPKUYigF3OwTWH14.jpg?width=576&height=768",
                            srcSet:
                              "https://framerusercontent.com/images/StmB3ZjBvsPKUYigF3OwTWH14.jpg?width=576&height=768 576w",
                          },
                        },
                      }}
                    >
                      <Image1WithFX
                        __fx_adjustPosition={false}
                        __fx_offset={0}
                        __fx_parallaxTransformEnabled
                        __fx_speed={94}
                        __perspectiveFX={false}
                        __targetOpacity={1}
                        background={{
                          alt: "Stone patio terrace with white outdoor seating under an orange umbrella surrounded by garden greenery at Zing Gardens",
                          fit: "fill",
                          intrinsicHeight: 768,
                          intrinsicWidth: 576,
                          loading: getLoadingLazyAtYPosition(viewportY + 960.6),
                          pixelHeight: 768,
                          pixelWidth: 576,
                          sizes: `max((min(${viewportWidth} - 80px, 1440px) * 1.19 - 96px) / 5.0673, 1px)`,
                          src: "https://framerusercontent.com/images/StmB3ZjBvsPKUYigF3OwTWH14.jpg?width=576&height=768",
                          srcSet:
                            "https://framerusercontent.com/images/StmB3ZjBvsPKUYigF3OwTWH14.jpg?width=576&height=768 576w",
                        }}
                        className={styles.roomImage}
                        data-name="Image"
                      />
                    </PropertyOverrides>
                  </MotionDivWithFX>
                  <MotionDivWithFX
                    __fx_animate={{ transition: transition4 }}
                    __fx_animateOnce
                    __fx_enter={animation1}
                    __fx_exit={animation4}
                    __fx_styleAppearEffectEnabled
                    __fx_threshold={0.2}
                    __perspectiveFX={false}
                    __targetOpacity={1}
                    className={styles.arcade}
                    data-name="Arcade"
                  >
                    <PropertyOverrides
                      breakpoint={baseVariant}
                      overrides={{
                        Phone: {
                          background: {
                            alt: "Four-story cream boutique apartment building framed by flowering bougainvillea and trees at Zing Gardens, Mombasa",
                            fit: "fill",
                            intrinsicHeight: 5390,
                            intrinsicWidth: 3664,
                            loading: getLoadingLazyAtYPosition(viewportY + 860.6),
                            pixelHeight: 5390,
                            pixelWidth: 3664,
                            sizes: `max((min(${viewportWidth} - 40px, 1440px) * 1.33 - 20px) / 2.4783, 1px)`,
                            src: "https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?width=3664&height=5390",
                            srcSet:
                              "https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?scale-down-to=1024&width=3664&height=5390 696w,https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?scale-down-to=2048&width=3664&height=5390 1392w,https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?scale-down-to=4096&width=3664&height=5390 2784w,https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?width=3664&height=5390 3664w",
                          },
                        },
                        Tablet: {
                          background: {
                            alt: "Four-story cream boutique apartment building framed by flowering bougainvillea and trees at Zing Gardens, Mombasa",
                            fit: "fill",
                            intrinsicHeight: 5390,
                            intrinsicWidth: 3664,
                            loading: getLoadingLazyAtYPosition(viewportY + 900.6),
                            pixelHeight: 5390,
                            pixelWidth: 3664,
                            sizes: `max((min(${viewportWidth} - 80px, 1440px) * 1.19 - 64px) / 3.7914, 1px)`,
                            src: "https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?width=3664&height=5390",
                            srcSet:
                              "https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?scale-down-to=1024&width=3664&height=5390 696w,https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?scale-down-to=2048&width=3664&height=5390 1392w,https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?scale-down-to=4096&width=3664&height=5390 2784w,https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?width=3664&height=5390 3664w",
                          },
                        },
                      }}
                    >
                      <Image1WithFX
                        __fx_adjustPosition={false}
                        __fx_offset={0}
                        __fx_parallaxTransformEnabled
                        __fx_speed={94}
                        __perspectiveFX={false}
                        __targetOpacity={1}
                        background={{
                          alt: "Four-story cream boutique apartment building framed by flowering bougainvillea and trees at Zing Gardens, Mombasa",
                          fit: "fill",
                          intrinsicHeight: 5390,
                          intrinsicWidth: 3664,
                          loading: getLoadingLazyAtYPosition(viewportY + 940.6),
                          pixelHeight: 5390,
                          pixelWidth: 3664,
                          sizes: `max((min(${viewportWidth} - 80px, 1440px) * 1.19 - 96px) / 3.7914, 1px)`,
                          src: "https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?width=3664&height=5390",
                          srcSet:
                            "https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?scale-down-to=1024&width=3664&height=5390 696w,https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?scale-down-to=2048&width=3664&height=5390 1392w,https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?scale-down-to=4096&width=3664&height=5390 2784w,https://framerusercontent.com/images/JUss4FYEgGFtX0tXZjHGOAC6Qo.jpg?width=3664&height=5390 3664w",
                        }}
                        className={styles.arcadeImage}
                        data-name="Image"
                      />
                    </PropertyOverrides>
                  </MotionDivWithFX>
                  <MotionDivWithFX
                    __fx_animate={{ transition: transition3 }}
                    __fx_animateOnce
                    __fx_enter={animation1}
                    __fx_exit={animation3}
                    __fx_styleAppearEffectEnabled
                    __fx_threshold={0.2}
                    __perspectiveFX={false}
                    __targetOpacity={1}
                    className={styles.courtyard}
                    data-name="Courtyard"
                  >
                    <PropertyOverrides
                      breakpoint={baseVariant}
                      overrides={{
                        Phone: {
                          background: {
                            alt: "Manicured garden lawn, tiled path, palm tree, and red flowering shrubs beside at Zing Gardens",
                            fit: "fill",
                            intrinsicHeight: 2930,
                            intrinsicWidth: 1836,
                            loading: getLoadingLazyAtYPosition(viewportY + 890.6),
                            pixelHeight: 2930,
                            pixelWidth: 1836,
                            sizes: `max((min(${viewportWidth} - 40px, 1440px) * 1.33 - 20px) / 3.3529, 1px)`,
                            src: "https://framerusercontent.com/images/2fmxsQwgH9ONz3Jmvch6cVncRY.jpg?width=1836&height=2930",
                            srcSet:
                              "https://framerusercontent.com/images/2fmxsQwgH9ONz3Jmvch6cVncRY.jpg?scale-down-to=1024&width=1836&height=2930 641w,https://framerusercontent.com/images/2fmxsQwgH9ONz3Jmvch6cVncRY.jpg?scale-down-to=2048&width=1836&height=2930 1283w,https://framerusercontent.com/images/2fmxsQwgH9ONz3Jmvch6cVncRY.jpg?width=1836&height=2930 1836w",
                          },
                        },
                        Tablet: {
                          background: {
                            alt: "Manicured garden lawn, tiled path, palm tree, and red flowering shrubs beside at Zing Gardens",
                            fit: "fill",
                            intrinsicHeight: 2930,
                            intrinsicWidth: 1836,
                            loading: getLoadingLazyAtYPosition(viewportY + 940.6),
                            pixelHeight: 2930,
                            pixelWidth: 1836,
                            sizes: `max((min(${viewportWidth} - 80px, 1440px) * 1.19 - 64px) / 5.0673, 1px)`,
                            src: "https://framerusercontent.com/images/2fmxsQwgH9ONz3Jmvch6cVncRY.jpg?width=1836&height=2930",
                            srcSet:
                              "https://framerusercontent.com/images/2fmxsQwgH9ONz3Jmvch6cVncRY.jpg?scale-down-to=1024&width=1836&height=2930 641w,https://framerusercontent.com/images/2fmxsQwgH9ONz3Jmvch6cVncRY.jpg?scale-down-to=2048&width=1836&height=2930 1283w,https://framerusercontent.com/images/2fmxsQwgH9ONz3Jmvch6cVncRY.jpg?width=1836&height=2930 1836w",
                          },
                        },
                      }}
                    >
                      <Image1WithFX
                        __fx_adjustPosition={false}
                        __fx_offset={0}
                        __fx_parallaxTransformEnabled
                        __fx_speed={94}
                        __perspectiveFX={false}
                        __targetOpacity={1}
                        background={{
                          alt: "Manicured garden lawn, tiled path, palm tree, and red flowering shrubs beside at Zing Gardens",
                          fit: "fill",
                          intrinsicHeight: 2930,
                          intrinsicWidth: 1836,
                          loading: getLoadingLazyAtYPosition(viewportY + 990.6),
                          pixelHeight: 2930,
                          pixelWidth: 1836,
                          sizes: `max((min(${viewportWidth} - 80px, 1440px) * 1.19 - 96px) / 5.0673, 1px)`,
                          src: "https://framerusercontent.com/images/2fmxsQwgH9ONz3Jmvch6cVncRY.jpg?width=1836&height=2930",
                          srcSet:
                            "https://framerusercontent.com/images/2fmxsQwgH9ONz3Jmvch6cVncRY.jpg?scale-down-to=1024&width=1836&height=2930 641w,https://framerusercontent.com/images/2fmxsQwgH9ONz3Jmvch6cVncRY.jpg?scale-down-to=2048&width=1836&height=2930 1283w,https://framerusercontent.com/images/2fmxsQwgH9ONz3Jmvch6cVncRY.jpg?width=1836&height=2930 1836w",
                        }}
                        className={styles.courtyardImage}
                        data-name="Image"
                      />
                    </PropertyOverrides>
                  </MotionDivWithFX>
                  {isDisplayed() && (
                    <MotionDivWithFX
                      __fx_animate={{ transition: transition2 }}
                      __fx_animateOnce
                      __fx_enter={animation1}
                      __fx_exit={animation2}
                      __fx_styleAppearEffectEnabled
                      __fx_threshold={0.2}
                      __perspectiveFX={false}
                      __targetOpacity={1}
                      className={cx(styles.vault, "hidden-phone")}
                      data-name="Vault"
                    >
                      <PropertyOverrides
                        breakpoint={baseVariant}
                        overrides={{
                          Tablet: {
                            background: {
                              alt: "Plate of golden samosas with ketchup, fresh kachumbari salad, lime, and pan fried sausage at Zing Gardens",
                              fit: "fill",
                              intrinsicHeight: 2240,
                              intrinsicWidth: 1790,
                              loading: getLoadingLazyAtYPosition(viewportY + 930.6),
                              pixelHeight: 2240,
                              pixelWidth: 1790,
                              sizes: `max((min(${viewportWidth} - 80px, 1440px) * 1.19 - 64px) / 5.8556, 1px)`,
                              src: "https://framerusercontent.com/images/XMWYzwfgkpsdcJzixXo2nfqi8.jpeg?width=1790&height=2240",
                              srcSet:
                                "https://framerusercontent.com/images/XMWYzwfgkpsdcJzixXo2nfqi8.jpeg?scale-down-to=1024&width=1790&height=2240 818w,https://framerusercontent.com/images/XMWYzwfgkpsdcJzixXo2nfqi8.jpeg?scale-down-to=2048&width=1790&height=2240 1636w,https://framerusercontent.com/images/XMWYzwfgkpsdcJzixXo2nfqi8.jpeg?width=1790&height=2240 1790w",
                            },
                          },
                        }}
                      >
                        <Image1WithFX
                          __fx_adjustPosition={false}
                          __fx_offset={0}
                          __fx_parallaxTransformEnabled
                          __fx_speed={94}
                          __perspectiveFX={false}
                          __targetOpacity={1}
                          background={{
                            alt: "Plate of golden samosas with ketchup, fresh kachumbari salad, lime, and pan fried sausage at Zing Gardens",
                            fit: "fill",
                            intrinsicHeight: 2240,
                            intrinsicWidth: 1790,
                            loading: getLoadingLazyAtYPosition(viewportY + 984.6),
                            pixelHeight: 2240,
                            pixelWidth: 1790,
                            sizes: `max((min(${viewportWidth} - 80px, 1440px) * 1.19 - 96px) / 5.8556, 1px)`,
                            src: "https://framerusercontent.com/images/XMWYzwfgkpsdcJzixXo2nfqi8.jpeg?width=1790&height=2240",
                            srcSet:
                              "https://framerusercontent.com/images/XMWYzwfgkpsdcJzixXo2nfqi8.jpeg?scale-down-to=1024&width=1790&height=2240 818w,https://framerusercontent.com/images/XMWYzwfgkpsdcJzixXo2nfqi8.jpeg?scale-down-to=2048&width=1790&height=2240 1636w,https://framerusercontent.com/images/XMWYzwfgkpsdcJzixXo2nfqi8.jpeg?width=1790&height=2240 1790w",
                          }}
                          className={styles.vaultImage}
                          data-name="Image"
                        />
                      </PropertyOverrides>
                    </MotionDivWithFX>
                  )}
                </div>
                <div className={styles.contentStory} data-name="Story">
                  <div className={styles.paragraphs} data-name="Paragraphs">
                    <RichTextWithFX
                      __fx_animate={{ transition: transition5 }}
                      __fx_animateOnce
                      __fx_enter={animation5}
                      __fx_exit={animation6}
                      __fx_styleAppearEffectEnabled
                      __fx_threshold={0.3}
                      __perspectiveFX={false}
                      __targetOpacity={1}
                      className={styles.paragraphsStory}
                      data-name="Story"
                      fonts={["Inter"]}
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <>
                        <p className="text-lead" dir="auto" style={{ "--df-text-alignment": "center" }}>
                          We built Zing Gardens around a simple idea: good spaces that bring people together,
                          whether they are here to rest, work, or gather.
                        </p>
                      </>
                    </RichTextWithFX>
                    <RichTextWithFX
                      __fx_animate={{ transition: transition6 }}
                      __fx_animateOnce
                      __fx_enter={animation5}
                      __fx_exit={animation7}
                      __fx_styleAppearEffectEnabled
                      __fx_threshold={0.3}
                      __perspectiveFX={false}
                      __targetOpacity={1}
                      className={styles.evening}
                      data-name="Evening"
                      fonts={["Inter"]}
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <>
                        <p className="text-lead" dir="auto" style={{ "--df-text-alignment": "center" }}>
                          As evening falls, the garden lamps come on, drinks reach the table, and
                          conversations linger late.
                        </p>
                      </>
                    </RichTextWithFX>
                  </div>
                  <MotionDivWithFX
                    __fx_animate={{ transition: transition6 }}
                    __fx_animateOnce
                    __fx_enter={animation5}
                    __fx_exit={animation7}
                    __fx_styleAppearEffectEnabled
                    __fx_threshold={0.3}
                    __perspectiveFX={false}
                    __targetOpacity={1}
                    className={styles.signOff}
                    data-name="Sign-off"
                  >
                    <div className={styles.signature} data-name="Signature">
                      <PropertyOverrides
                        breakpoint={baseVariant}
                        overrides={{
                          Phone: {
                            background: {
                              alt: "Lucia & Marco",
                              fit: "fill",
                              intrinsicHeight: 535,
                              intrinsicWidth: 433,
                              loading: getLoadingLazyAtYPosition(viewportY + 1734.4833),
                              pixelHeight: 535,
                              pixelWidth: 433,
                              positionX: "center",
                              positionY: "center",
                              sizes: "120px",
                              src: "https://framerusercontent.com/images/Gq8ReZZZKl9NNRxbfLvtNmr9wSQ.svg?width=433&height=535",
                              srcSet:
                                "https://framerusercontent.com/images/Gq8ReZZZKl9NNRxbfLvtNmr9wSQ.svg?width=433&height=535 433w",
                            },
                          },
                          Tablet: {
                            background: {
                              alt: "Lucia & Marco",
                              fit: "fill",
                              intrinsicHeight: 535,
                              intrinsicWidth: 433,
                              loading: getLoadingLazyAtYPosition(viewportY + 1834.4833),
                              pixelHeight: 535,
                              pixelWidth: 433,
                              positionX: "center",
                              positionY: "center",
                              sizes: "120px",
                              src: "https://framerusercontent.com/images/Gq8ReZZZKl9NNRxbfLvtNmr9wSQ.svg?width=433&height=535",
                              srcSet:
                                "https://framerusercontent.com/images/Gq8ReZZZKl9NNRxbfLvtNmr9wSQ.svg?width=433&height=535 433w",
                            },
                          },
                        }}
                      >
                        <Image1
                          background={{
                            alt: "Lucia & Marco",
                            fit: "fill",
                            intrinsicHeight: 535,
                            intrinsicWidth: 433,
                            loading: getLoadingLazyAtYPosition(viewportY + 1904.4833),
                            pixelHeight: 535,
                            pixelWidth: 433,
                            positionX: "center",
                            positionY: "center",
                            sizes: "120px",
                            src: "https://framerusercontent.com/images/Gq8ReZZZKl9NNRxbfLvtNmr9wSQ.svg?width=433&height=535",
                            srcSet:
                              "https://framerusercontent.com/images/Gq8ReZZZKl9NNRxbfLvtNmr9wSQ.svg?width=433&height=535 433w",
                          }}
                          className={styles.ink}
                          data-name="Ink"
                        />
                      </PropertyOverrides>
                    </div>
                    <RichText
                      className={styles.hosts}
                      data-name="Hosts"
                      fonts={["Inter"]}
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <>
                        <p className="text-caption" dir="auto">
                          Your hosts
                        </p>
                      </>
                    </RichText>
                  </MotionDivWithFX>
                </div>
              </div>
            </section>
            <section className={styles.days} data-name="Days" id="days" ref={ref2}>
              <div className={styles.daysIntro} data-name="Intro">
                <PropertyOverrides breakpoint={baseVariant} overrides={{ Phone: { effect: textEffect2 } }}>
                  <RichText
                    className={styles.title}
                    data-name="Title"
                    effect={textEffect1}
                    fonts={["Inter"]}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <h2 className="text-h2" dir="auto" style={{ "--df-text-alignment": "center" }}>
                        A day at Zing…
                      </h2>
                    </>
                  </RichText>
                </PropertyOverrides>
                <RichTextWithFX
                  __fx_animate={{ transition: transition9 }}
                  __fx_animateOnce
                  __fx_enter={animation10}
                  __fx_exit={animation11}
                  __fx_styleAppearEffectEnabled
                  __fx_threshold={0.2}
                  __perspectiveFX={false}
                  __targetOpacity={1}
                  className={styles.description}
                  data-name="Description"
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      className="text-body-1"
                      dir="auto"
                      style={{ "--df-text-alignment": "center", "--df-text-color": "var(--token-6a6056)" }}
                    >
                      From a morning swim to staying the night, six ways guests like to spend their time here.
                    </p>
                  </>
                </RichTextWithFX>
              </div>
              <PropertyOverrides
                breakpoint={baseVariant}
                overrides={{ Phone: { y: viewportY + 2190.95 }, Tablet: { y: viewportY + 2330.95 } }}
              >
                <ComponentViewportProvider height={859} width={viewportWidth} y={viewportY + 2540.95}>
                  <Container className={styles.daysFrame} data-name="Days frame" name="Days frame">
                    <DaysFrame
                      day5Place="Warm lights and easy drinks with friends."
                      day2Photo={addImageAlt(
                        {
                          pixelHeight: 1836,
                          pixelWidth: 3120,
                          src: "https://framerusercontent.com/images/RfO2mHVf1oJrDSWdxwBftqHQw.jpg?width=3120&height=1836",
                          srcSet:
                            "https://framerusercontent.com/images/RfO2mHVf1oJrDSWdxwBftqHQw.jpg?scale-down-to=512&width=3120&height=1836 512w,https://framerusercontent.com/images/RfO2mHVf1oJrDSWdxwBftqHQw.jpg?scale-down-to=1024&width=3120&height=1836 1024w,https://framerusercontent.com/images/RfO2mHVf1oJrDSWdxwBftqHQw.jpg?scale-down-to=2048&width=3120&height=1836 2048w,https://framerusercontent.com/images/RfO2mHVf1oJrDSWdxwBftqHQw.jpg?width=3120&height=1836 3120w",
                        },
                        "Cupped hands holding freshly picked green olives",
                      )}
                      day4Place="Cool green vines overhead, and nowhere else to be"
                      day6Title="Stay the night"
                      day3Photo={addImageAlt(
                        {
                          pixelHeight: 1633,
                          pixelWidth: 1400,
                          src: "https://framerusercontent.com/images/VqNXt9eIbBRTqRuxbo9OhzqcCE.jpeg?width=1400&height=1633",
                          srcSet:
                            "https://framerusercontent.com/images/VqNXt9eIbBRTqRuxbo9OhzqcCE.jpeg?scale-down-to=1024&width=1400&height=1633 877w,https://framerusercontent.com/images/VqNXt9eIbBRTqRuxbo9OhzqcCE.jpeg?width=1400&height=1633 1400w",
                        },
                        "lunch near the pool",
                      )}
                      height="100%"
                      name="Days frame"
                      day2Title="Working remotely"
                      day1Place="The pool is quiet before the coastal heat rises"
                      day5Title="Evenings at Teeren Lounge"
                      day3Title="Lunch in the shade"
                      day5Photo={addImageAlt(
                        {
                          pixelHeight: 683,
                          pixelWidth: 1024,
                          src: "https://framerusercontent.com/images/yHFuKJNmWyrcroSp6B04wXBHc.jpg?width=1024&height=683",
                          srcSet:
                            "https://framerusercontent.com/images/yHFuKJNmWyrcroSp6B04wXBHc.jpg?scale-down-to=512&width=1024&height=683 512w,https://framerusercontent.com/images/yHFuKJNmWyrcroSp6B04wXBHc.jpg?width=1024&height=683 1024w",
                        },
                        "A country lane between dry stone walls at sunset",
                      )}
                      style={{ width: "100%" }}
                      day6Photo={addImageAlt(
                        {
                          pixelHeight: 1728,
                          pixelWidth: 2300,
                          src: "https://framerusercontent.com/images/NdYMENxZMSmyg3L9sGU0366tB0.jpeg?width=2300&height=1728",
                          srcSet:
                            "https://framerusercontent.com/images/NdYMENxZMSmyg3L9sGU0366tB0.jpeg?scale-down-to=512&width=2300&height=1728 512w,https://framerusercontent.com/images/NdYMENxZMSmyg3L9sGU0366tB0.jpeg?scale-down-to=1024&width=2300&height=1728 1024w,https://framerusercontent.com/images/NdYMENxZMSmyg3L9sGU0366tB0.jpeg?scale-down-to=2048&width=2300&height=1728 2048w,https://framerusercontent.com/images/NdYMENxZMSmyg3L9sGU0366tB0.jpeg?width=2300&height=1728 2300w",
                        },
                        "Citimall Nyali",
                      )}
                      day1Photo={addImageAlt(
                        {
                          pixelHeight: 1398,
                          pixelWidth: 1288,
                          src: "https://framerusercontent.com/images/jcrFTklA87R1klqbFnI90E1DEFs.jpg?width=1288&height=1398",
                          srcSet:
                            "https://framerusercontent.com/images/jcrFTklA87R1klqbFnI90E1DEFs.jpg?scale-down-to=1024&width=1288&height=1398 943w,https://framerusercontent.com/images/jcrFTklA87R1klqbFnI90E1DEFs.jpg?width=1288&height=1398 1288w",
                        },
                        "An open window onto the pool among the olive trees",
                      )}
                      day3Place="Easy afternoons tucked beneath the pargola"
                      day4Title="The quiet hours"
                      width="100%"
                      day4Photo={addImageAlt(
                        {
                          pixelHeight: 3664,
                          pixelWidth: 8160,
                          src: "https://framerusercontent.com/images/Z2P2Lg0ZbCNh3nuZbiUnPY6w2E.jpg?width=8160&height=3664",
                          srcSet:
                            "https://framerusercontent.com/images/Z2P2Lg0ZbCNh3nuZbiUnPY6w2E.jpg?scale-down-to=512&width=8160&height=3664 512w,https://framerusercontent.com/images/Z2P2Lg0ZbCNh3nuZbiUnPY6w2E.jpg?scale-down-to=1024&width=8160&height=3664 1024w,https://framerusercontent.com/images/Z2P2Lg0ZbCNh3nuZbiUnPY6w2E.jpg?scale-down-to=2048&width=8160&height=3664 2048w,https://framerusercontent.com/images/Z2P2Lg0ZbCNh3nuZbiUnPY6w2E.jpg?scale-down-to=4096&width=8160&height=3664 4096w,https://framerusercontent.com/images/Z2P2Lg0ZbCNh3nuZbiUnPY6w2E.jpg?width=8160&height=3664 8160w",
                        },
                        "Afternoon light through a linen blind onto a plaster wall",
                      )}
                      day2Place="Laptop open in the breeze, steady focus until noon"
                      day6Place="Hotel-crisp sheets, homelike stays, right on site"
                    />
                  </Container>
                </ComponentViewportProvider>
              </PropertyOverrides>
            </section>
            <section className={styles.dining} data-name="Dining" id="dining" ref={ref3}>
              <div className={styles.diningContent} data-name="Content">
                <div className={styles.text} data-name="Text">
                  <div className={styles.intro} data-name="Intro">
                    <RichText
                      className={styles.heading}
                      data-name="Heading"
                      effect={textEffect2}
                      fonts={["Inter"]}
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <>
                        <h2 className="text-h2" dir="auto" style={{ "--df-text-alignment": "start" }}>
                          A table at Teeren Lounge.
                        </h2>
                      </>
                    </RichText>
                    <RichTextWithFX
                      __fx_animate={{ transition: transition5 }}
                      __fx_animateOnce
                      __fx_enter={animation10}
                      __fx_exit={animation12}
                      __fx_styleAppearEffectEnabled
                      __fx_threshold={0.3}
                      __perspectiveFX={false}
                      __targetOpacity={1}
                      className={styles.description2}
                      data-name="Description"
                      fonts={["Inter"]}
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <>
                        <p className="text-body-1" dir="auto">
                          This is an open-air dining lounge at Zing Gardens, set beneath a "pecky" cypress wood pergola. Staying
                          guests and outside visitors are welcome.
                        </p>
                      </>
                    </RichTextWithFX>
                  </div>
                  <MotionDivWithFX
                    __fx_animate={{ transition: transition6 }}
                    __fx_animateOnce
                    __fx_enter={animation10}
                    __fx_exit={animation13}
                    __fx_styleAppearEffectEnabled
                    __fx_threshold={0.3}
                    __perspectiveFX={false}
                    __targetOpacity={1}
                    className={styles.meals}
                    data-name="Meals"
                  >
                    <PropertyOverrides
                      breakpoint={baseVariant}
                      overrides={{ Phone: { y: viewportY + 3420.55 }, Tablet: { y: viewportY + 3600.55 } }}
                    >
                      <ComponentViewportProvider height={200} y={viewportY + 3800.55}>
                        <Container className={styles.breakfast} data-name="Breakfast" name="Breakfast">
                          <Meal
                            time="11 to 12"
                            height="100%"
                            name="Breakfast"
                            width="100%"
                            meal="Breakfast"
                          />
                        </Container>
                      </ComponentViewportProvider>
                    </PropertyOverrides>
                    <PropertyOverrides
                      breakpoint={baseVariant}
                      overrides={{ Phone: { y: viewportY + 3420.55 }, Tablet: { y: viewportY + 3600.55 } }}
                    >
                      <ComponentViewportProvider height={200} y={viewportY + 3800.55}>
                        <Container className={styles.lunch} data-name="Lunch" name="Lunch">
                          <Meal time="1 to 3" height="100%" name="Lunch" width="100%" meal="Lunch" />
                        </Container>
                      </ComponentViewportProvider>
                    </PropertyOverrides>
                    <PropertyOverrides
                      breakpoint={baseVariant}
                      overrides={{ Phone: { y: viewportY + 3420.55 }, Tablet: { y: viewportY + 3600.55 } }}
                    >
                      <ComponentViewportProvider height={200} y={viewportY + 3800.55}>
                        <Container className={styles.dinner} data-name="Dinner" name="Dinner">
                          <Meal time="At eight" height="100%" name="Dinner" width="100%" meal="Dinner" />
                        </Container>
                      </ComponentViewportProvider>
                    </PropertyOverrides>
                  </MotionDivWithFX>
                  <MotionDivWithFX
                    __fx_animate={{ transition: transition10 }}
                    __fx_animateOnce
                    __fx_enter={animation10}
                    __fx_exit={animation14}
                    __fx_styleAppearEffectEnabled
                    __fx_threshold={0.3}
                    __perspectiveFX={false}
                    __targetOpacity={0.15}
                    className={styles.actions}
                    data-name="Actions"
                  >
                    <PropertyOverrides
                      breakpoint={baseVariant}
                      overrides={{ Phone: { y: viewportY + 3660.55 }, Tablet: { y: viewportY + 3840.55 } }}
                    >
                      {/* <ComponentViewportProvider height={26} y={viewportY + 4040.55}>
                        <Container className={styles.seeTheMenu} data-name="See the menu" name="See the menu">
                          <Button
                            label="See the menu"
                            height="100%"
                            color="var(--token-1c1713-alt)"
                            name="See the menu"
                            width="100%"
                          />
                        </Container>
                      </ComponentViewportProvider> */}
                    </PropertyOverrides>
                  </MotionDivWithFX>
                </div>
                <div className={styles.photos} data-name="Photos">
                  <figure className={styles.terrace} data-name="Terrace">
                    <div className={styles.terraceFrame} data-name="Frame">
                      <div
                        className={styles.terraceDriftTrigger}
                        data-name="Drift trigger"
                        id="dining-loggia"
                        ref={ref4}
                      />
                      <PropertyOverrides
                        breakpoint={baseVariant}
                        overrides={{
                          Phone: {
                            __fx_transformTargets: [
                              {
                                target: {
                                  opacity: 1,
                                  rotate: 0,
                                  rotateX: 0,
                                  rotateY: 0,
                                  scale: 1,
                                  skewX: 0,
                                  skewY: 0,
                                  x: 0,
                                  y: -24,
                                },
                              },
                              {
                                ref: ref4,
                                target: {
                                  opacity: 1,
                                  rotate: 0,
                                  rotateX: 0,
                                  rotateY: 0,
                                  scale: 1,
                                  skewX: 0,
                                  skewY: 0,
                                  x: 0,
                                  y: 24,
                                },
                              },
                            ],
                          },
                          Tablet: {
                            __fx_transformTargets: [
                              {
                                target: {
                                  opacity: 1,
                                  rotate: 0,
                                  rotateX: 0,
                                  rotateY: 0,
                                  scale: 1,
                                  skewX: 0,
                                  skewY: 0,
                                  x: 0,
                                  y: -32,
                                },
                              },
                              {
                                ref: ref4,
                                target: {
                                  opacity: 1,
                                  rotate: 0,
                                  rotateX: 0,
                                  rotateY: 0,
                                  scale: 1,
                                  skewX: 0,
                                  skewY: 0,
                                  x: 0,
                                  y: 32,
                                },
                              },
                            ],
                          },
                        }}
                      >
                        <MotionDivWithFX
                          __fx_styleTransformEffectEnabled
                          __fx_transformTargets={[
                            {
                              target: {
                                opacity: 1,
                                rotate: 0,
                                rotateX: 0,
                                rotateY: 0,
                                scale: 1,
                                skewX: 0,
                                skewY: 0,
                                x: 0,
                                y: -40,
                              },
                            },
                            {
                              ref: ref4,
                              target: {
                                opacity: 1,
                                rotate: 0,
                                rotateX: 0,
                                rotateY: 0,
                                scale: 1,
                                skewX: 0,
                                skewY: 0,
                                x: 0,
                                y: 40,
                              },
                            },
                          ]}
                          __fx_transformTrigger="onScrollTarget"
                          __fx_transformViewportThreshold={1}
                          __perspectiveFX={false}
                          __targetOpacity={1}
                          className={styles.terraceDrift}
                          data-name="Drift"
                        >
                          <PropertyOverrides
                            breakpoint={baseVariant}
                            overrides={{
                              Phone: {
                                background: {
                                  alt: "Shaded tiled courtyard terrace beneath a timber pergola with white columns at Teeren Lounge, Zing Gardens",
                                  fit: "fill",
                                  intrinsicHeight: 912,
                                  intrinsicWidth: 1724,
                                  loading: getLoadingLazyAtYPosition(viewportY + 3702.55),
                                  pixelHeight: 912,
                                  pixelWidth: 1724,
                                  sizes: `max(min(${viewportWidth} - 40px, 1440px), 50px)`,
                                  src: "https://framerusercontent.com/images/KJsb3lDYYW5hKrLukJKYiiq6yo.png?width=1724&height=912",
                                  srcSet:
                                    "https://framerusercontent.com/images/KJsb3lDYYW5hKrLukJKYiiq6yo.png?scale-down-to=512&width=1724&height=912 512w,https://framerusercontent.com/images/KJsb3lDYYW5hKrLukJKYiiq6yo.png?scale-down-to=1024&width=1724&height=912 1024w,https://framerusercontent.com/images/KJsb3lDYYW5hKrLukJKYiiq6yo.png?width=1724&height=912 1724w",
                                },
                              },
                              Tablet: {
                                background: {
                                  alt: "Shaded tiled courtyard terrace beneath a timber pergola with white columns at Teeren Lounge, Zing Gardens",
                                  fit: "fill",
                                  intrinsicHeight: 912,
                                  intrinsicWidth: 1724,
                                  loading: getLoadingLazyAtYPosition(viewportY + 3914.55),
                                  pixelHeight: 912,
                                  pixelWidth: 1724,
                                  sizes: `max(min(${viewportWidth} - 80px, 1440px), 50px)`,
                                  src: "https://framerusercontent.com/images/KJsb3lDYYW5hKrLukJKYiiq6yo.png?width=1724&height=912",
                                  srcSet:
                                    "https://framerusercontent.com/images/KJsb3lDYYW5hKrLukJKYiiq6yo.png?scale-down-to=512&width=1724&height=912 512w,https://framerusercontent.com/images/KJsb3lDYYW5hKrLukJKYiiq6yo.png?scale-down-to=1024&width=1724&height=912 1024w,https://framerusercontent.com/images/KJsb3lDYYW5hKrLukJKYiiq6yo.png?width=1724&height=912 1724w",
                                },
                              },
                            }}
                          >
                            <Image1WithFX
                              __fx_animate={{ transition: transition4 }}
                              __fx_animateOnce
                              __fx_enter={animation15}
                              __fx_exit={animation16}
                              __fx_styleAppearEffectEnabled
                              __fx_threshold={0.2}
                              __perspectiveFX={false}
                              __targetOpacity={1}
                              background={{
                                alt: "Shaded tiled courtyard terrace beneath a timber pergola with white columns at Teeren Lounge, Zing Gardens",
                                fit: "fill",
                                intrinsicHeight: 912,
                                intrinsicWidth: 1724,
                                loading: getLoadingLazyAtYPosition(viewportY + 3509.95),
                                pixelHeight: 912,
                                pixelWidth: 1724,
                                sizes: `max((min(${viewportWidth} - 80px, 1440px) - 120px) / 1.5714, 50px)`,
                                src: "https://framerusercontent.com/images/KJsb3lDYYW5hKrLukJKYiiq6yo.png?width=1724&height=912",
                                srcSet:
                                  "https://framerusercontent.com/images/KJsb3lDYYW5hKrLukJKYiiq6yo.png?scale-down-to=512&width=1724&height=912 512w,https://framerusercontent.com/images/KJsb3lDYYW5hKrLukJKYiiq6yo.png?scale-down-to=1024&width=1724&height=912 1024w,https://framerusercontent.com/images/KJsb3lDYYW5hKrLukJKYiiq6yo.png?width=1724&height=912 1724w",
                              }}
                              className={styles.image}
                              data-name="Image"
                            />
                          </PropertyOverrides>
                        </MotionDivWithFX>
                      </PropertyOverrides>
                    </div>
                    <MotionFigcaptionWithFX
                      __fx_animate={{ transition: transition11 }}
                      __fx_animateOnce
                      __fx_enter={animation5}
                      __fx_exit={animation17}
                      __fx_styleAppearEffectEnabled
                      __fx_threshold={0.3}
                      __perspectiveFX={false}
                      __targetOpacity={1}
                      className={styles.caption}
                      data-name="Caption"
                    >
                      <RichText
                        className={styles.caption2}
                        data-name="Caption"
                        fonts={["Inter"]}
                        verticalAlignment="top"
                        withExternalLayout
                      >
                        <>
                          <p className="text-caption" dir="auto">
                            The terrace, for breakfast in the shade
                          </p>
                        </>
                      </RichText>
                    </MotionFigcaptionWithFX>
                  </figure>
                  <figure className={styles.longRoom} data-name="Long room">
                    <div className={styles.longRoomFrame} data-name="Frame">
                      <div
                        className={styles.longRoomDriftTrigger}
                        data-name="Drift trigger"
                        id="dining-terrace"
                        ref={ref5}
                      />
                      <PropertyOverrides
                        breakpoint={baseVariant}
                        overrides={{
                          Phone: {
                            __fx_transformTargets: [
                              {
                                target: {
                                  opacity: 1,
                                  rotate: 0,
                                  rotateX: 0,
                                  rotateY: 0,
                                  scale: 1,
                                  skewX: 0,
                                  skewY: 0,
                                  x: 0,
                                  y: -24,
                                },
                              },
                              {
                                ref: ref5,
                                target: {
                                  opacity: 1,
                                  rotate: 0,
                                  rotateX: 0,
                                  rotateY: 0,
                                  scale: 1,
                                  skewX: 0,
                                  skewY: 0,
                                  x: 0,
                                  y: 24,
                                },
                              },
                            ],
                          },
                          Tablet: {
                            __fx_transformTargets: [
                              {
                                target: {
                                  opacity: 1,
                                  rotate: 0,
                                  rotateX: 0,
                                  rotateY: 0,
                                  scale: 1,
                                  skewX: 0,
                                  skewY: 0,
                                  x: 0,
                                  y: -32,
                                },
                              },
                              {
                                ref: ref5,
                                target: {
                                  opacity: 1,
                                  rotate: 0,
                                  rotateX: 0,
                                  rotateY: 0,
                                  scale: 1,
                                  skewX: 0,
                                  skewY: 0,
                                  x: 0,
                                  y: 32,
                                },
                              },
                            ],
                          },
                        }}
                      >
                        <MotionDivWithFX
                          __fx_styleTransformEffectEnabled
                          __fx_transformTargets={[
                            {
                              target: {
                                opacity: 1,
                                rotate: 0,
                                rotateX: 0,
                                rotateY: 0,
                                scale: 1,
                                skewX: 0,
                                skewY: 0,
                                x: 0,
                                y: -40,
                              },
                            },
                            {
                              ref: ref5,
                              target: {
                                opacity: 1,
                                rotate: 0,
                                rotateX: 0,
                                rotateY: 0,
                                scale: 1,
                                skewX: 0,
                                skewY: 0,
                                x: 0,
                                y: 40,
                              },
                            },
                          ]}
                          __fx_transformTrigger="onScrollTarget"
                          __fx_transformViewportThreshold={1}
                          __perspectiveFX={false}
                          __targetOpacity={1}
                          className={styles.longRoomDrift}
                          data-name="Drift"
                        >
                          <PropertyOverrides
                            breakpoint={baseVariant}
                            overrides={{
                              Phone: {
                                background: {
                                  alt: "Outdoor stone patio table with white chairs under an orange umbrella amidst palm trees.",
                                  fit: "fill",
                                  intrinsicHeight: 768,
                                  intrinsicWidth: 576,
                                  loading: getLoadingLazyAtYPosition(viewportY + 4267.3),
                                  pixelHeight: 768,
                                  pixelWidth: 576,
                                  sizes: `calc(max(min(${viewportWidth} - 40px, 1440px), 50px) * 0.74)`,
                                  src: "https://framerusercontent.com/images/StmB3ZjBvsPKUYigF3OwTWH14.jpg?width=576&height=768",
                                  srcSet:
                                    "https://framerusercontent.com/images/StmB3ZjBvsPKUYigF3OwTWH14.jpg?width=576&height=768 576w",
                                },
                              },
                              Tablet: {
                                background: {
                                  alt: "Outdoor stone patio table with white chairs under an orange umbrella amidst palm trees.",
                                  fit: "fill",
                                  intrinsicHeight: 768,
                                  intrinsicWidth: 576,
                                  loading: getLoadingLazyAtYPosition(viewportY + 4519.3),
                                  pixelHeight: 768,
                                  pixelWidth: 576,
                                  sizes: `calc(max(min(${viewportWidth} - 80px, 1440px), 50px) * 0.56)`,
                                  src: "https://framerusercontent.com/images/StmB3ZjBvsPKUYigF3OwTWH14.jpg?width=576&height=768",
                                  srcSet:
                                    "https://framerusercontent.com/images/StmB3ZjBvsPKUYigF3OwTWH14.jpg?width=576&height=768 576w",
                                },
                              },
                            }}
                          >
                            <Image1WithFX
                              __fx_animate={{ transition: transition4 }}
                              __fx_animateOnce
                              __fx_enter={animation15}
                              __fx_exit={animation16}
                              __fx_styleAppearEffectEnabled
                              __fx_threshold={0.2}
                              __perspectiveFX={false}
                              __targetOpacity={1}
                              background={{
                                alt: "Outdoor stone patio table with white chairs under an orange umbrella amidst palm trees.",
                                fit: "fill",
                                intrinsicHeight: 768,
                                intrinsicWidth: 576,
                                loading: getLoadingLazyAtYPosition(viewportY + 4154.7),
                                pixelHeight: 768,
                                pixelWidth: 576,
                                sizes: `calc(max((min(${viewportWidth} - 80px, 1440px) - 120px) / 1.5714, 50px) * 0.56)`,
                                src: "https://framerusercontent.com/images/StmB3ZjBvsPKUYigF3OwTWH14.jpg?width=576&height=768",
                                srcSet:
                                  "https://framerusercontent.com/images/StmB3ZjBvsPKUYigF3OwTWH14.jpg?width=576&height=768 576w",
                              }}
                              className={styles.image2}
                              data-name="Image"
                            />
                          </PropertyOverrides>
                        </MotionDivWithFX>
                      </PropertyOverrides>
                    </div>
                    <MotionFigcaptionWithFX
                      __fx_animate={{ transition: transition11 }}
                      __fx_animateOnce
                      __fx_enter={animation5}
                      __fx_exit={animation17}
                      __fx_styleAppearEffectEnabled
                      __fx_threshold={0.3}
                      __perspectiveFX={false}
                      __targetOpacity={1}
                      className={styles.caption3}
                      data-name="Caption"
                    >
                      <RichText
                        className={styles.caption4}
                        data-name="Caption"
                        fonts={["Inter"]}
                        verticalAlignment="top"
                        withExternalLayout
                      >
                        <>
                          <p className="text-caption" dir="auto">
                            Outdoor patio table under an orange umbrella, for lunch in the garden
                          </p>
                        </>
                      </RichText>
                    </MotionFigcaptionWithFX>
                  </figure>
                </div>
              </div>
            </section>
            <PropertyOverrides
              breakpoint={baseVariant}
              overrides={{ Phone: { y: viewportY + 4876.05 }, Tablet: { y: viewportY + 5156.05 } }}
            >
              <ComponentViewportProvider height={900} width={viewportWidth} y={viewportY + 4869.45}>
                <Container
                  className={styles.breakDiningToAmenities}
                  data-name="Break (Dining to Amenities)"
                  name="Break (Dining to Amenities)"
                >
                  <Break
                    line2="where water is still warm at dusk."
                    line1="Fourteen minutes to Nyali beach,"
                    height="100%"
                    showLine2
                    name="Break (Dining to Amenities)"
                    style={{ height: "100%", width: "100%" }}
                    photo={addImageAlt(
                      {
                        pixelHeight: 1728,
                        pixelWidth: 2304,
                        src: "https://framerusercontent.com/images/AwyS4Rw6xOgkYiQT4ZoAEbsK9vw.jpeg?width=2304&height=1728",
                        srcSet:
                          "https://framerusercontent.com/images/AwyS4Rw6xOgkYiQT4ZoAEbsK9vw.jpeg?scale-down-to=512&width=2304&height=1728 512w,https://framerusercontent.com/images/AwyS4Rw6xOgkYiQT4ZoAEbsK9vw.jpeg?scale-down-to=1024&width=2304&height=1728 1024w,https://framerusercontent.com/images/AwyS4Rw6xOgkYiQT4ZoAEbsK9vw.jpeg?scale-down-to=2048&width=2304&height=1728 2048w,https://framerusercontent.com/images/AwyS4Rw6xOgkYiQT4ZoAEbsK9vw.jpeg?width=2304&height=1728 2304w",
                      },
                      "Minutes from Nyali Beach & Haller Park.",
                    )}
                    shade={0.5}
                    width="100%"
                  />
                </Container>
              </ComponentViewportProvider>
            </PropertyOverrides>
            <section className={styles.amenities} data-name="Amenities" id="amenities" ref={ref6}>
              <div className={styles.amenitiesContent} data-name="Content">
                <div className={styles.intro2} data-name="Intro">
                  <RichText
                    className={styles.heading2}
                    data-name="Heading"
                    effect={textEffect2}
                    fonts={["Inter"]}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <h2 className="text-h2" dir="auto" style={{ "--df-text-alignment": "center" }}>
                        {"Everything at Zing… "}
                      </h2>
                    </>
                  </RichText>
                  <RichTextWithFX
                    __fx_animate={{ transition: transition5 }}
                    __fx_animateOnce
                    __fx_enter={animation10}
                    __fx_exit={animation12}
                    __fx_styleAppearEffectEnabled
                    __fx_threshold={0.3}
                    __perspectiveFX={false}
                    __targetOpacity={1}
                    className={styles.description3}
                    data-name="Description"
                    fonts={["Inter"]}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <p className="text-body-1" dir="auto" style={{ "--df-text-alignment": "center" }}>
                        {"Everything here is part of your stay. "}
                      </p>
                      <p className="text-body-1" dir="auto" style={{ "--df-text-alignment": "center" }}>
                        Most spaces need no booking, just ask for the rest.
                      </p>
                    </>
                  </RichTextWithFX>
                </div>
                <ComponentViewportProvider>
                  <Container
                    className={styles.windowPanes}
                    data-name="Window panes"
                    isAuthoredByUser
                    name="Window panes"
                    nodeId="Window panes"
                    scopeId="HomePage"
                  >
                    <WindowPanes
                      barWidth={2}
                      canvasPlace={0}
                      clear="var(--token-1e160f-0)"
                      entrance
                      height="100%"
                      hoursFont={{
                        fontFamily: '"Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif',
                        fontSize: "15px",
                        fontStyle: "normal",
                        fontWeight: 300,
                        letterSpacing: "0em",
                        lineHeight: "1.45em",
                      }}
                      id="WindowPanes"
                      labelColor="var(--token-fbf5ec)"
                      lineFont={{
                        fontFamily: '"Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif',
                        fontSize: "17px",
                        fontStyle: "normal",
                        fontWeight: 300,
                        letterSpacing: "0em",
                        lineHeight: "1.6em",
                      }}
                      name="Window panes"
                      nameFont={{
                        fontFamily: '"Newsreader", "Newsreader Placeholder", serif',
                        fontSize: "30px",
                        fontStyle: "normal",
                        fontWeight: 300,
                        letterSpacing: "-0.01em",
                        lineHeight: "1.15em",
                      }}
                      paneColor="var(--token-d7d4cc)"
                      paneFont={{
                        fontFamily: '"Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif',
                        fontSize: "15px",
                        fontStyle: "normal",
                        fontWeight: 300,
                        letterSpacing: "0em",
                        lineHeight: "1.3em",
                      }}
                      phoneNameSize={22}
                      place1Hours="Open from 11 am to 6 pm"
                      place1Line="Clear water for morning laps or afternoon dips"
                      place1Name="The pool"
                      place1Photo={addImageAlt(
                        {
                          pixelHeight: 1706,
                          pixelWidth: 2560,
                          src: "https://framerusercontent.com/images/Ox6y0TG0Vk2dvYN9UsXIQm3xRE.avif?width=2560&height=1706",
                          srcSet:
                            "https://framerusercontent.com/images/Ox6y0TG0Vk2dvYN9UsXIQm3xRE.avif?scale-down-to=512&width=2560&height=1706 512w,https://framerusercontent.com/images/Ox6y0TG0Vk2dvYN9UsXIQm3xRE.avif?scale-down-to=1024&width=2560&height=1706 1024w,https://framerusercontent.com/images/Ox6y0TG0Vk2dvYN9UsXIQm3xRE.avif?scale-down-to=2048&width=2560&height=1706 2048w,https://framerusercontent.com/images/Ox6y0TG0Vk2dvYN9UsXIQm3xRE.avif?width=2560&height=1706 2560w",
                        },
                        "Outdoor blue swimming pool with shaded poolside loungers and palm trees at Zing Gardens, Mombasa",
                      )}
                      place2Hours="Open from 11 am to 9 pm"
                      place2Line="White arches and smooth tiles linking every wing"
                      place2Name="Mediterranean-style courtyards"
                      place2Photo={addImageAlt(
                        {
                          pixelHeight: 1580,
                          pixelWidth: 2560,
                          src: "https://framerusercontent.com/images/2OSh25q8oBkY9gLVPjpz1ulbeTI.jpeg?width=2560&height=1580",
                          srcSet:
                            "https://framerusercontent.com/images/2OSh25q8oBkY9gLVPjpz1ulbeTI.jpeg?scale-down-to=512&width=2560&height=1580 512w,https://framerusercontent.com/images/2OSh25q8oBkY9gLVPjpz1ulbeTI.jpeg?scale-down-to=1024&width=2560&height=1580 1024w,https://framerusercontent.com/images/2OSh25q8oBkY9gLVPjpz1ulbeTI.jpeg?scale-down-to=2048&width=2560&height=1580 2048w,https://framerusercontent.com/images/2OSh25q8oBkY9gLVPjpz1ulbeTI.jpeg?width=2560&height=1580 2560w",
                        },
                        "Sunlit tiled courtyard seen through a white archway surrounded by Mediterranean-style residences at Zing Gardens",
                      )}
                      place3Hours="Open from 11 am to 6 pm"
                      place3Line="Shaded grass and tall palms across two compounds"
                      place3Name="Lush gardens"
                      place3Photo={addImageAlt(
                        {
                          pixelHeight: 1344,
                          pixelWidth: 2574,
                          src: "https://framerusercontent.com/images/wl8ORSNx98zUcZfQhHcXx163fWE.jpeg?width=2574&height=1344",
                          srcSet:
                            "https://framerusercontent.com/images/wl8ORSNx98zUcZfQhHcXx163fWE.jpeg?scale-down-to=512&width=2574&height=1344 512w,https://framerusercontent.com/images/wl8ORSNx98zUcZfQhHcXx163fWE.jpeg?scale-down-to=1024&width=2574&height=1344 1024w,https://framerusercontent.com/images/wl8ORSNx98zUcZfQhHcXx163fWE.jpeg?scale-down-to=2048&width=2574&height=1344 2048w,https://framerusercontent.com/images/wl8ORSNx98zUcZfQhHcXx163fWE.jpeg?width=2574&height=1344 2574w",
                        },
                        "Sunlit green lawn shaded by lush tropical trees and a stone-bordered garden bed at Zing Gardens",
                      )}
                      place4Hours="By arrangement"
                      place4Line="Tented lawn setups for private celebrations"
                      place4Name="Garden Events "
                      place4Photo={addImageAlt(
                        {
                          pixelHeight: 1204,
                          pixelWidth: 1812,
                          src: "https://framerusercontent.com/images/8VED5zGAf5YWtWKhfHgZPgiow.jpg?width=1812&height=1204",
                          srcSet:
                            "https://framerusercontent.com/images/8VED5zGAf5YWtWKhfHgZPgiow.jpg?scale-down-to=512&width=1812&height=1204 512w,https://framerusercontent.com/images/8VED5zGAf5YWtWKhfHgZPgiow.jpg?scale-down-to=1024&width=1812&height=1204 1024w,https://framerusercontent.com/images/8VED5zGAf5YWtWKhfHgZPgiow.jpg?width=1812&height=1204 1812w",
                        },
                        "White, black, and gold event tent set up on the garden lawn with seating for outdoor gatherings at Zing Gardens",
                      )}
                      place5Hours="Open from 11 am"
                      place5Line="Open-air dining and drinks beneath the pergola"
                      place5Name="Teeren Lounge"
                      place5Photo={addImageAlt(
                        {
                          pixelHeight: 1344,
                          pixelWidth: 2943,
                          src: "https://framerusercontent.com/images/yDLxEhGlZpLrOyW4y0rK7MuD8U.jpeg?width=2943&height=1344",
                          srcSet:
                            "https://framerusercontent.com/images/yDLxEhGlZpLrOyW4y0rK7MuD8U.jpeg?scale-down-to=512&width=2943&height=1344 512w,https://framerusercontent.com/images/yDLxEhGlZpLrOyW4y0rK7MuD8U.jpeg?scale-down-to=1024&width=2943&height=1344 1024w,https://framerusercontent.com/images/yDLxEhGlZpLrOyW4y0rK7MuD8U.jpeg?scale-down-to=2048&width=2943&height=1344 2048w,https://framerusercontent.com/images/yDLxEhGlZpLrOyW4y0rK7MuD8U.jpeg?width=2943&height=1344 2943w",
                        },
                        "Open-air dining area at Teeren Lounge with wooden tables, white pillars, pergola roof, and outdoor TV",
                      )}
                      place6Hours="Open daily"
                      place6Line="Spacious on-site parking for residence and guests."
                      place6Name="Ample parking"
                      place6Photo={addImageAlt(
                        {
                          pixelHeight: 3664,
                          pixelWidth: 8160,
                          src: "https://framerusercontent.com/images/4fXQ6s4rRiA0aQL6eSHrRCk.jpg?width=8160&height=3664",
                          srcSet:
                            "https://framerusercontent.com/images/4fXQ6s4rRiA0aQL6eSHrRCk.jpg?scale-down-to=512&width=8160&height=3664 512w,https://framerusercontent.com/images/4fXQ6s4rRiA0aQL6eSHrRCk.jpg?scale-down-to=1024&width=8160&height=3664 1024w,https://framerusercontent.com/images/4fXQ6s4rRiA0aQL6eSHrRCk.jpg?scale-down-to=2048&width=8160&height=3664 2048w,https://framerusercontent.com/images/4fXQ6s4rRiA0aQL6eSHrRCk.jpg?scale-down-to=4096&width=8160&height=3664 4096w,https://framerusercontent.com/images/4fXQ6s4rRiA0aQL6eSHrRCk.jpg?width=8160&height=3664 8160w",
                        },
                        "Spacious parking area with greenery, flowering shrubs inside Zing Gardens",
                      )}
                      place7Hours="Open daily"
                      place7Line="A vine-covered bench built for slow reading"
                      place7Name="The vine trellis"
                      place7Photo={addImageAlt(
                        {
                          pixelHeight: 3664,
                          pixelWidth: 6745,
                          src: "https://framerusercontent.com/images/8yGa4SjmDWnD3O8aRlYSECIexpQ.jpg?width=6745&height=3664",
                          srcSet:
                            "https://framerusercontent.com/images/8yGa4SjmDWnD3O8aRlYSECIexpQ.jpg?scale-down-to=512&width=6745&height=3664 512w,https://framerusercontent.com/images/8yGa4SjmDWnD3O8aRlYSECIexpQ.jpg?scale-down-to=1024&width=6745&height=3664 1024w,https://framerusercontent.com/images/8yGa4SjmDWnD3O8aRlYSECIexpQ.jpg?scale-down-to=2048&width=6745&height=3664 2048w,https://framerusercontent.com/images/8yGa4SjmDWnD3O8aRlYSECIexpQ.jpg?scale-down-to=4096&width=6745&height=3664 4096w,https://framerusercontent.com/images/8yGa4SjmDWnD3O8aRlYSECIexpQ.jpg?width=6745&height=3664 6745w",
                        },
                        "Shaded wooden garden trellis covered in lush green climbing vines and foliage at Zing Gardens",
                      )}
                      place8Hours="By booking"
                      place8Line="Furnished apartments for restful overnight stays"
                      place8Name="On-site Airbnbs"
                      place8Photo={addImageAlt(
                        {
                          pixelHeight: 1707,
                          pixelWidth: 2560,
                          src: "https://framerusercontent.com/images/gftgPK64TwK88iCYzd74yWM2C8.jpeg?width=2560&height=1707",
                          srcSet:
                            "https://framerusercontent.com/images/gftgPK64TwK88iCYzd74yWM2C8.jpeg?scale-down-to=512&width=2560&height=1707 512w,https://framerusercontent.com/images/gftgPK64TwK88iCYzd74yWM2C8.jpeg?scale-down-to=1024&width=2560&height=1707 1024w,https://framerusercontent.com/images/gftgPK64TwK88iCYzd74yWM2C8.jpeg?scale-down-to=2048&width=2560&height=1707 2048w,https://framerusercontent.com/images/gftgPK64TwK88iCYzd74yWM2C8.jpeg?width=2560&height=1707 2560w",
                        },
                        "Furnished boutique apartment living room with a teal sofa, flat-screen TV, blue curtains, and sunset wall art",
                      )}
                      secondaryColor="var(--token-6a6056)"
                      shade="var(--token-1e160f-60)"
                      style={{ width: "100%" }}
                      tabletNameSize={26}
                      textColor="var(--token-1c1713-alt)"
                      width="100%"
                    />
                  </Container>
                </ComponentViewportProvider>
              </div>
            </section>
            <ResolveLinks
              links={[
                { href: { hash: ":uPUXyTsOb", webPageId: "ue8K9MbWW" }, implicitPathVariables: undefined },
                { href: { hash: ":uPUXyTsOb", webPageId: "ue8K9MbWW" }, implicitPathVariables: undefined },
                { href: { hash: ":uPUXyTsOb", webPageId: "ue8K9MbWW" }, implicitPathVariables: undefined },
              ]}
            >
              {(resolvedLinks) => (
                <PropertyOverrides
                  breakpoint={baseVariant}
                  overrides={{ Phone: { y: viewportY + 6482.65 }, Tablet: { y: viewportY + 6842.65 } }}
                >
                  <ComponentViewportProvider height={1158} width={viewportWidth} y={viewportY + 6696.05}>
                    <Container className={styles.gettingHere} data-name="Getting here" name="Getting here">
                      <PropertyOverrides
                        breakpoint={baseVariant}
                        overrides={{
                          Phone: { mI4Q_Tga9: resolvedLinks[2], variant: matchVariant("Phone") },
                          Tablet: { mI4Q_Tga9: resolvedLinks[1], variant: matchVariant("Tablet") },
                        }}
                      >
                        <GettingHere
                          height="100%"
                          bodyLine2="Airport and SGR pickups arranged on request."
                          bodyLine1="Set in Bombolulu, just off Nyali Road in Mombasa."
                          photo={addImageAlt(
                            {
                              pixelHeight: 2240,
                              pixelWidth: 1790,
                              src: "https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?width=1790&height=2240",
                              srcSet:
                                "https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?scale-down-to=1024&width=1790&height=2240 818w,https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?scale-down-to=2048&width=1790&height=2240 1636w,https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?width=1790&height=2240 1790w",
                            },
                            "Lush green lawn with flowering purple shrubs and soft-white apartment buildings at Zing Gardens in Mombasa",
                          )}
                          name="Getting here"
                          style={{ width: "100%" }}
                          variant={matchVariant("Desktop")}
                          width="100%"
                          link2="https://maps.app.goo.gl/jEoTMG3BuQU1Ahdz6"
                        />
                      </PropertyOverrides>
                    </Container>
                  </ComponentViewportProvider>
                </PropertyOverrides>
              )}
            </ResolveLinks>
          </motion.main>
        </motion.div>
        <div id="overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

const HomePage = withFonts(Component) as typeof Component;
export default asPage(HomePage);

HomePage.displayName = "Home";

HomePage.defaultProps = { height: 9061.38, width: 1200 };

addFonts(HomePage, [...FramedFonts, ...ButtonFonts], { supportsExplicitInterCodegen: true });

HomePage.loader = {
  load: (props, context) => {
    return runTasksWithYield(
      [
        () => forwardLoader(Framed, {}, context),
        () => forwardLoader(DaysFrame, {}, context),
        () => forwardLoader(Meal, {}, context),
        () => forwardLoader(Button, {}, context),
        () => forwardLoader(Break, {}, context),
        () => forwardLoader(GettingHere, {}, context),
      ],
      context,
    );
  },
};
