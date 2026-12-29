"use client";

import "@/styles/fonts/inter.css";
import styles from "./not-found.module.css";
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
  getRootLayoutProp,
  HTMLStyle,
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
  withOptimizedAppearEffect,
} from "@/deframer";
import { LayoutGroup, motion, MotionConfigContext } from "motion/react";
import * as React from "react";
import Button from "@/components/button";
import DiningPlace from "@/components/dining-place";
import * as h1Room from "@/styles/text/h1-room";
import * as lead from "@/styles/text/lead";

const RichTextWithOptimizedAppearEffect = withOptimizedAppearEffect(RichText);
const ButtonFonts = getFonts(Button);
const MotionDivWithOptimizedAppearEffect = withOptimizedAppearEffect(motion.div);
const DiningPlaceFonts = getFonts(DiningPlace);
const ContainerWithFX = withFX(Container);

const breakpoints = {
  Phone: "(max-width: 809.98px)",
  Desktop: "(min-width: 1200px)",
  Tablet: "(min-width: 810px) and (max-width: 1199.98px)",
} as const;

/** Classes that hide a layer at a breakpoint (the kit styles them per media query). */
const hiddenClassNames = { Phone: "hidden-phone", Desktop: "hidden-desktop", Tablet: "hidden-tablet" };

const animation = { opacity: 1, rotate: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 170 };

const transition1 = { delay: 0.08, duration: 0.9, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const textEffect = {
  effect: animation,
  repeat: false,
  startDelay: 0.3,
  tokenization: "character",
  transition: transition1,
  trigger: "onMount",
  type: "appear",
} as const;

const transition2 = { delay: 0.45, duration: 0.55, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const animation1 = {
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

const animation2 = {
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

const transition3 = { delay: 0.55, duration: 0.55, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const animation3 = {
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

const animation4 = {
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

const transition4 = { delay: 0.1, duration: 0.6, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const animation5 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition4,
  x: 0,
  y: 24,
} as const;

const transition5 = { delay: 0.18, duration: 0.6, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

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
  y: 24,
} as const;

const transition6 = { delay: 0.26, duration: 0.6, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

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
  y: 24,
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

  const scopingClassNames = cx(styles.page, h1Room.className, lead.className);

  const hasLayoutTemplate = React.useContext(GeneratedComponentContext)?.isLayoutTemplate;

  const hasInheritedFlowEffect = Boolean(
    (React.useContext(MotionConfigContext)?.transition as { layout?: unknown } | undefined)?.layout,
  );

  const motionLayout = getRootLayoutProp(hasLayoutTemplate, hasInheritedFlowEffect);

  const componentScopeId = "mk4umRLnm";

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
        <HTMLStyle value="html body { background: none; }" />
        <motion.div
          {...restProps}
          className={cx(scopingClassNames, styles.root, className)}
          ref={refBinding}
          style={style}
        >
          <motion.main className={styles.main} data-name="Main" layout={motionLayout}>
            <section className={styles.notFound} data-name="Not found">
              <div className={styles.content} data-name="Content">
                <div className={styles.intro} data-name="Intro">
                  <div className={styles.mask} data-name="Mask">
                    <RichText
                      className={styles.title}
                      data-name="Title"
                      effect={textEffect}
                      fonts={["Inter"]}
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <>
                        <h1
                          className="text-h1-room"
                          dir="auto"
                          style={{
                            "--df-text-alignment": "center",
                            "--df-text-color": "var(--token-1c1713-alt)",
                          }}
                        >
                          <span style={{ "--df-text-color": "var(--token-1c1713-alt)" }}>Not found</span>
                        </h1>
                      </>
                    </RichText>
                  </div>
                  <div className={styles.foot} data-name="Foot">
                    <RichTextWithOptimizedAppearEffect
                      animate={animation1}
                      className={styles.line}
                      data-appear-id="skveyx"
                      data-name="Line"
                      fonts={["Inter"]}
                      initial={animation2}
                      optimized
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <>
                        <p
                          className="text-lead"
                          dir="auto"
                          style={{
                            "--df-text-alignment": "center",
                            "--df-text-color": "var(--token-1c1713-alt)",
                          }}
                        >
                          <span style={{ "--df-text-color": "var(--token-1c1713-alt)" }}>
                            The link may be old, or the page has moved.
                          </span>
                          <br />
                          <span style={{ "--df-text-color": "var(--token-1c1713-alt)" }}>
                            The rest of the house is open.
                          </span>
                        </p>
                      </>
                    </RichTextWithOptimizedAppearEffect>
                    <MotionDivWithOptimizedAppearEffect
                      animate={animation3}
                      className={styles.links}
                      data-appear-id="1nkh81e"
                      data-name="Links"
                      initial={animation2}
                      optimized
                    >
                      <PropertyOverrides
                        breakpoint={baseVariant}
                        overrides={{ Phone: { y: viewportY + 511.4 }, Tablet: { y: viewportY + 545.4 } }}
                      >
                        <ComponentViewportProvider height={26} y={viewportY + 565.4}>
                          <Container
                            className={styles.backToTheHouse}
                            data-name="Back to the house"
                            name="Back to the house"
                          >
                            <PropertyOverrides
                              breakpoint={baseVariant}
                              overrides={{ Phone: { link: "/" }, Tablet: { link: "/" } }}
                            >
                              <Button
                                label="Back to the house"
                                height="100%"
                                color="var(--token-1c1713-alt)"
                                name="Back to the house"
                                width="100%"
                                link="/"
                              />
                            </PropertyOverrides>
                          </Container>
                        </ComponentViewportProvider>
                      </PropertyOverrides>
                    </MotionDivWithOptimizedAppearEffect>
                  </div>
                </div>
                <nav className={styles.waysIn} data-name="Ways in">
                  <ResolveLinks
                    links={[
                      { href: { webPageId: "Md3_ulKqA" }, implicitPathVariables: undefined },
                      { href: { webPageId: "Md3_ulKqA" }, implicitPathVariables: undefined },
                      { href: { webPageId: "Md3_ulKqA" }, implicitPathVariables: undefined },
                    ]}
                  >
                    {(resolvedLinks1) => (
                      <PropertyOverrides
                        breakpoint={baseVariant}
                        overrides={{
                          Phone: { width: `min(${viewportWidth} - 40px, 1440px)`, y: viewportY + 593.4 },
                          Tablet: {
                            width: `max((min(${viewportWidth} - 80px, 1440px) - 40px) / 3, 1px)`,
                            y: viewportY + 643.4,
                          },
                        }}
                      >
                        <ComponentViewportProvider
                          height={496}
                          width={`max((min(${viewportWidth} - 80px, 1440px) - 48px) / 3, 1px)`}
                          y={viewportY + 687.4}
                        >
                          <ContainerWithFX
                            __fx_animate={{ transition: transition4 }}
                            __fx_animateOnce
                            __fx_enter={animation4}
                            __fx_exit={animation5}
                            __fx_styleAppearEffectEnabled
                            __fx_threshold={0.15}
                            __perspectiveFX={false}
                            __targetOpacity={1}
                            className={styles.theRooms}
                            data-name="The rooms"
                            name="The rooms"
                            rendersWithMotion
                          >
                            <PropertyOverrides
                              breakpoint={baseVariant}
                              overrides={{
                                Phone: { link: resolvedLinks1[2], variant: matchVariant("Still") },
                                Tablet: { link: resolvedLinks1[1] },
                              }}
                            >
                              <DiningPlace
                                height="100%"
                                link={resolvedLinks1[0]}
                                name="The rooms"
                                photo={addImageAlt(
                                  {
                                    pixelHeight: 1616,
                                    pixelWidth: 1293,
                                    src: "https://framerusercontent.com/images/Vjgi7vpn4AE1w35MzuFOZRvIRE.webp?width=1293&height=1616",
                                    srcSet:
                                      "https://framerusercontent.com/images/Vjgi7vpn4AE1w35MzuFOZRvIRE.webp?scale-down-to=1024&width=1293&height=1616 819w,https://framerusercontent.com/images/Vjgi7vpn4AE1w35MzuFOZRvIRE.webp?width=1293&height=1616 1293w",
                                  },
                                  "Morning light through the blinds onto a wooden bed",
                                )}
                                name1="The rooms"
                                style={{ width: "100%" }}
                                variant={matchVariant("Drift")}
                                width="100%"
                              />
                            </PropertyOverrides>
                          </ContainerWithFX>
                        </ComponentViewportProvider>
                      </PropertyOverrides>
                    )}
                  </ResolveLinks>
                  <ResolveLinks
                    links={[
                      { href: { webPageId: "ap7FKHFqi" }, implicitPathVariables: undefined },
                      { href: { webPageId: "ap7FKHFqi" }, implicitPathVariables: undefined },
                      { href: { webPageId: "ap7FKHFqi" }, implicitPathVariables: undefined },
                    ]}
                  >
                    {(resolvedLinks2) => (
                      <PropertyOverrides
                        breakpoint={baseVariant}
                        overrides={{
                          Phone: { width: `min(${viewportWidth} - 40px, 1440px)`, y: viewportY + 1129.4 },
                          Tablet: {
                            width: `max((min(${viewportWidth} - 80px, 1440px) - 40px) / 3, 1px)`,
                            y: viewportY + 643.4,
                          },
                        }}
                      >
                        <ComponentViewportProvider
                          height={496}
                          width={`max((min(${viewportWidth} - 80px, 1440px) - 48px) / 3, 1px)`}
                          y={viewportY + 687.4}
                        >
                          <ContainerWithFX
                            __fx_animate={{ transition: transition5 }}
                            __fx_animateOnce
                            __fx_enter={animation4}
                            __fx_exit={animation6}
                            __fx_styleAppearEffectEnabled
                            __fx_threshold={0.15}
                            __perspectiveFX={false}
                            __targetOpacity={1}
                            className={styles.theTable}
                            data-name="The table"
                            name="The table"
                            rendersWithMotion
                          >
                            <PropertyOverrides
                              breakpoint={baseVariant}
                              overrides={{
                                Phone: { link: resolvedLinks2[2], variant: matchVariant("Still") },
                                Tablet: { link: resolvedLinks2[1] },
                              }}
                            >
                              <DiningPlace
                                height="100%"
                                link={resolvedLinks2[0]}
                                name="The table"
                                photo={addImageAlt(
                                  {
                                    pixelHeight: 1250,
                                    pixelWidth: 1000,
                                    src: "https://framerusercontent.com/images/bGtB2GLgzxdgnLpHU2mA0aZWVHY.webp?width=1000&height=1250",
                                    srcSet:
                                      "https://framerusercontent.com/images/bGtB2GLgzxdgnLpHU2mA0aZWVHY.webp?scale-down-to=1024&width=1000&height=1250 819w,https://framerusercontent.com/images/bGtB2GLgzxdgnLpHU2mA0aZWVHY.webp?width=1000&height=1250 1000w",
                                  },
                                  "A long table laid with candles and bottles of bay leaves",
                                )}
                                name1="The table"
                                style={{ width: "100%" }}
                                variant={matchVariant("Drift")}
                                width="100%"
                              />
                            </PropertyOverrides>
                          </ContainerWithFX>
                        </ComponentViewportProvider>
                      </PropertyOverrides>
                    )}
                  </ResolveLinks>
                  <ResolveLinks
                    links={[
                      { href: { webPageId: "g5FzIdDse" }, implicitPathVariables: undefined },
                      { href: { webPageId: "g5FzIdDse" }, implicitPathVariables: undefined },
                      { href: { webPageId: "g5FzIdDse" }, implicitPathVariables: undefined },
                    ]}
                  >
                    {(resolvedLinks3) => (
                      <PropertyOverrides
                        breakpoint={baseVariant}
                        overrides={{
                          Phone: { width: `min(${viewportWidth} - 40px, 1440px)`, y: viewportY + 1665.4 },
                          Tablet: {
                            width: `max((min(${viewportWidth} - 80px, 1440px) - 40px) / 3, 1px)`,
                            y: viewportY + 643.4,
                          },
                        }}
                      >
                        <ComponentViewportProvider
                          height={496}
                          width={`max((min(${viewportWidth} - 80px, 1440px) - 48px) / 3, 1px)`}
                          y={viewportY + 687.4}
                        >
                          <ContainerWithFX
                            __fx_animate={{ transition: transition6 }}
                            __fx_animateOnce
                            __fx_enter={animation4}
                            __fx_exit={animation7}
                            __fx_styleAppearEffectEnabled
                            __fx_threshold={0.15}
                            __perspectiveFX={false}
                            __targetOpacity={1}
                            className={styles.theBathHouse}
                            data-name="The bath house"
                            name="The bath house"
                            rendersWithMotion
                          >
                            <PropertyOverrides
                              breakpoint={baseVariant}
                              overrides={{
                                Phone: { link: resolvedLinks3[2], variant: matchVariant("Still") },
                                Tablet: { link: resolvedLinks3[1] },
                              }}
                            >
                              <DiningPlace
                                height="100%"
                                link={resolvedLinks3[0]}
                                name="The bath house"
                                photo={addImageAlt(
                                  {
                                    pixelHeight: 1733,
                                    pixelWidth: 1386,
                                    src: "https://framerusercontent.com/images/3a8LgetdlxuXEMuqnj0MQU3urvI.webp?width=1386&height=1733",
                                    srcSet:
                                      "https://framerusercontent.com/images/3a8LgetdlxuXEMuqnj0MQU3urvI.webp?scale-down-to=1024&width=1386&height=1733 818w,https://framerusercontent.com/images/3a8LgetdlxuXEMuqnj0MQU3urvI.webp?width=1386&height=1733 1386w",
                                  },
                                  "Stone arches reflected in the still water of the bath house",
                                )}
                                name1="The bath house"
                                style={{ width: "100%" }}
                                variant={matchVariant("Drift")}
                                width="100%"
                              />
                            </PropertyOverrides>
                          </ContainerWithFX>
                        </ComponentViewportProvider>
                      </PropertyOverrides>
                    )}
                  </ResolveLinks>
                </nav>
              </div>
            </section>
          </motion.main>
        </motion.div>
        <div id="overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

const NotFoundPage = withFonts(Component) as typeof Component;
export default asPage(NotFoundPage);

NotFoundPage.displayName = "404";

NotFoundPage.defaultProps = { height: 200, width: 1200 };

addFonts(NotFoundPage, [...ButtonFonts, ...DiningPlaceFonts], { supportsExplicitInterCodegen: true });

NotFoundPage.loader = {
  load: (props, context) => {
    return runTasksWithYield(
      [() => forwardLoader(Button, {}, context), () => forwardLoader(DiningPlace, {}, context)],
      context,
    );
  },
};
