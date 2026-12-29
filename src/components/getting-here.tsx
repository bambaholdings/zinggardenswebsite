"use client";

import "@/styles/fonts/inter.css";
import styles from "./getting-here.module.css";
import {
  addFonts,
  addPropertyOverrides,
  clientOnly,
  ComponentViewportProvider,
  createLayoutDependency,
  cx,
  forwardLoader,
  getFonts,
  getLoadingLazyAtYPosition,
  Image as Image1,
  isSet,
  RichText,
  runTasksWithYield,
  SmartComponentScopedContainer,
  toResponsiveImage,
  useComponentViewport,
  useFallbackRef,
  useStateVariable,
  useVariantState,
  VariantScope,
  withCodeBoundaryForOverrides,
  withFonts,
  withFX,
} from "@/deframer";
import { motion } from "motion/react";
import * as React from "react";

import { withBreakPhoto, withBreakWindow } from "@/vendor/break-photo";
import * as h2 from "@/styles/text/h2";
import * as lead from "@/styles/text/lead";
import * as body1 from "@/styles/text/body-1";
import Button from "@/components/button";

// Browser-only code: loaded after hydration, as on the published site.
const GoogleMaps = clientOnly(() => import("@/vendor/google-maps"));

const Image1WithBreakPhoto = withCodeBoundaryForOverrides(Image1, {
  nodeId: "Image1",
  override: withBreakPhoto,
  scopeId: "GettingHere",
});
const GoogleMapsFonts = getFonts(GoogleMaps);
const ButtonFonts = getFonts(Button);
const MotionDivWithFX = withFX(motion.div);
const MotionSectionWithBreakWindow = withCodeBoundaryForOverrides(motion.section, {
  nodeId: "layer",
  override: withBreakWindow,
  scopeId: "GettingHere",
});

const cycleOrder = ["Desktop", "Tablet", "Phone"];

const variantClassNames = { Tablet: styles.tablet, Phone: styles.phone };

const transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" } as const;

const animation = {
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

const transition2 = { delay: 0.1, duration: 0.6, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const animation1 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition2,
  x: 0,
  y: 24,
} as const;

const animation2 = { opacity: 0.001, rotate: 0, scale: 1, skewX: 0, skewY: 3, x: 0, y: 16 };

const transition3 = { delay: 0.08, duration: 0.9, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const textEffect = {
  effect: animation2,
  repeat: false,
  threshold: 0.9,
  tokenization: "word",
  transition: transition3,
  trigger: "onInView",
  type: "appear",
} as const;

const getProps = ({
  bodyLine1,
  bodyLine2,
  cardOnLeft,
  heading,
  height,
  id,
  link2Label,
  mapZoom,
  photo,
  place1,
  place2,
  place3,
  place4,
  showMap,
  time1,
  time2,
  time3,
  time4,
  width,
  zingGardensBombolulu,
  onBodyLine1Change,
  onBodyLine2Change,
  onCardOnLeftChange,
  onHeadingChange,
  onMapZoomChange,
  onPlace1Change,
  onPlace2Change,
  onPlace3Change,
  onPlace4Change,
  onShowMapChange,
  onTime1Change,
  onTime2Change,
  onTime3Change,
  onTime4Change,
  onZingGardensBomboluluChange,
  ...props
}: any) => ({
  ...props,
  link2Label: link2Label ?? "Open in Google Maps",
  bodyLine2: bodyLine2 ?? "A direct drive from the coast, airport, and SGR.",
  place4: place4 ?? "",
  heading: heading ?? "Getting here",
  bodyLine1: bodyLine1 ?? "Set in Bombolulu, just off Nyali Road in Mombasa. ",
  photo: photo ?? {
    pixelHeight: 2240,
    pixelWidth: 1790,
    src: "https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?width=1790&height=2240",
    srcSet:
      "https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?scale-down-to=1024&width=1790&height=2240 818w,https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?scale-down-to=2048&width=1790&height=2240 1636w,https://framerusercontent.com/images/7Cor4NWmDXmdn527xkhFm6XKzAw.jpeg?width=1790&height=2240 1790w",
  },
  time4: time4 ?? "",
  time3: time3 ?? "30 min",
  mapZoom: mapZoom ?? 14,
  cardOnLeft: cardOnLeft ?? false,
  time1: time1 ?? "7 min",
  place2: place2 ?? "Moi International Airport",
  time2: time2 ?? "20 min",
  variant: props.variant ?? "Desktop",
  zingGardensBombolulu: zingGardensBombolulu ?? "-4.027559928764073, 39.691081511656726",
  place3: place3 ?? "Mombasa SGR Terminus",
  place1: place1 ?? "Haller Park & Nyali",
  showMap: showMap ?? true,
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
  cardOnLeft?: boolean;
  heading?: string;
  bodyLine1?: string;
  bodyLine2?: string;
  place1?: string;
  time1?: string;
  place2?: string;
  time2?: string;
  place3?: string;
  time3?: string;
  place4?: string;
  time4?: string;
  showMap?: boolean;
  zingGardensBombolulu?: string;
  mapZoom?: number;
  link2Label?: string;
  link2?: string;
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

  const {
    style,
    className,
    layoutId,
    variant,
    photo,
    cardOnLeft,
    heading,
    bodyLine1,
    bodyLine2,
    place1,
    time1,
    place2,
    time2,
    place3,
    time3,
    place4,
    time4,
    showMap,
    zingGardensBombolulu,
    mapZoom,
    link2Label: externalLink2Label,
    onLink2LabelChange: setExternalLink2Label,
    link2,
    ...restProps
  } = getProps(props);

  const [link2Label, setLink2Label] = useStateVariable(externalLink2Label, setExternalLink2Label);

  const { baseVariant, classNames, gestureHandlers, gestureVariant, variants } = useVariantState({
    cycleOrder,
    defaultVariant: "Desktop",
    ref: refBinding,
    variant,
    variantClassNames,
  });

  const layoutDependency = createLayoutDependency(props, variants);

  const scopingClassNames = cx(styles.gettingHere, h2.className, body1.className, lead.className);

  const isDisplayed = () => {
    if (baseVariant === "Phone") return true;
    return false;
  };

  const isDisplayed1 = () => {
    if (baseVariant === "Phone") return false;
    return true;
  };

  const visible = isSet(place4);

  const simdomValue = Math.max(171.84 + (visible !== false ? 57.28 : 0), 0);

  const simdomValue1 = showMap !== false ? 288 : 0;

  const simdomValue2 = Math.max(420.6 + simdomValue + simdomValue1, 0);

  const simdomValue3 = Math.max(simdomValue2 + 96, cardOnLeft !== false ? 1 : 0, 0);

  const simdomValue4 = showMap !== false ? 328 : 0;

  const simdomValue5 = Math.max(420.6 + simdomValue + simdomValue4, 0);

  const isDisplayed2 = (value) => {
    if (baseVariant === "Phone") return false;
    return value;
  };

  return (
    <VariantScope layoutGroup={layoutId ?? defaultLayoutId} animate={variants} transition={transition1}>
      <motion.div
        {...restProps}
        {...gestureHandlers}
        className={cx(scopingClassNames, styles.root, className, classNames)}
        data-name={baseVariant}
        layoutDependency={layoutDependency}
        layoutId="Desktop"
        ref={refBinding}
        style={style}
      >
        <MotionSectionWithBreakWindow
          className={styles.window}
          data-name="Window"
          layoutDependency={layoutDependency}
          layoutId="Window"
          style={{ backgroundColor: "var(--token-281d14)" }}
          variants={{ Phone: { backgroundColor: "var(--token-f5f2ee)" } }}
        >
          {isDisplayed() && (
            <motion.div
              className={styles.paperBase}
              data-name="Paper base"
              layoutDependency={layoutDependency}
              layoutId="Paper base"
            />
          )}
          {isDisplayed1() && (
            <Image1WithBreakPhoto
              background={{
                alt: "",
                fit: "fill",
                loading: getLoadingLazyAtYPosition(viewportY),
                pixelHeight: 2240,
                pixelWidth: 1790,
                sizes: viewportWidth,
                ...toResponsiveImage(photo),
              }}
              className={styles.photo}
              data-name="Photo"
              layoutDependency={layoutDependency}
              layoutId="Photo"
            />
          )}
          {isDisplayed() && (
            <Image1
              background={{
                alt: "",
                fit: "fill",
                pixelHeight: 2240,
                pixelWidth: 1790,
                ...toResponsiveImage(photo),
                ...{ positionX: "center", positionY: "center" },
              }}
              className={styles.bandPhoto}
              data-name="Band photo"
              layoutDependency={layoutDependency}
              layoutId="Band photo"
              {...addPropertyOverrides(
                {
                  Phone: {
                    background: {
                      alt: "",
                      fit: "fill",
                      loading: getLoadingLazyAtYPosition(viewportY),
                      pixelHeight: 2240,
                      pixelWidth: 1790,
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
          )}
          <motion.div
            className={styles.content}
            data-name="Content"
            layoutDependency={layoutDependency}
            layoutId="Content"
          >
            <MotionDivWithFX
              __fx_animate={{ transition: transition2 }}
              __fx_animateOnce
              __fx_enter={animation}
              __fx_exit={animation1}
              __fx_styleAppearEffectEnabled
              __fx_threshold={0.3}
              __perspectiveFX={false}
              __smartComponentFX
              __targetOpacity={1}
              className={styles.card}
              data-name="Card"
              layoutDependency={layoutDependency}
              layoutId="Card"
              style={{ backgroundColor: "var(--token-f5f2ee)" }}
            >
              <motion.div
                className={styles.intro}
                data-name="Intro"
                layoutDependency={layoutDependency}
                layoutId="Intro"
              >
                <RichText
                  className={styles.heading}
                  data-name="Heading"
                  effect={textEffect}
                  fonts={["Inter"]}
                  layoutDependency={layoutDependency}
                  layoutId="Heading"
                  text={heading}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <motion.h2 className="text-h2" dir="auto">
                      Heading
                    </motion.h2>
                  </>
                </RichText>
                <motion.div
                  className={styles.body}
                  data-name="Body"
                  layoutDependency={layoutDependency}
                  layoutId="Body"
                >
                  <RichText
                    className={styles.line}
                    data-name="Line 1"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="Line 1"
                    text={bodyLine1}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <motion.p
                        className="text-body-1"
                        dir="auto"
                        style={{ "--df-text-color": "var(--token-6a6056)" }}
                      >
                        Body line 1
                      </motion.p>
                    </>
                  </RichText>
                  <RichText
                    className={styles.line2}
                    data-name="Line 2"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="Line 2"
                    text={bodyLine2}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <motion.p
                        className="text-body-1"
                        dir="auto"
                        style={{ "--df-text-color": "var(--token-6a6056)" }}
                      >
                        Body line 2
                      </motion.p>
                    </>
                  </RichText>
                </motion.div>
              </motion.div>
              <motion.div
                className={styles.times}
                data-border
                data-name="Times"
                layoutDependency={layoutDependency}
                layoutId="Times"
              >
                <motion.div
                  className={styles.row1}
                  data-border
                  data-name="Row 1"
                  layoutDependency={layoutDependency}
                  layoutId="Row 1"
                >
                  <RichText
                    className={styles.row1Place}
                    data-name="Place"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="Place"
                    text={place1}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <motion.p
                        className="text-body-1"
                        dir="auto"
                        style={{ "--df-text-color": "var(--token-6a6056)" }}
                      >
                        Place 1
                      </motion.p>
                    </>
                  </RichText>
                  <RichText
                    className={styles.row1Time}
                    data-name="Time"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="Time"
                    text={time1}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <motion.p className="text-lead" dir="auto">
                        Time 1
                      </motion.p>
                    </>
                  </RichText>
                </motion.div>
                <motion.div
                  className={styles.row2}
                  data-border
                  data-name="Row 2"
                  layoutDependency={layoutDependency}
                  layoutId="Row 2"
                >
                  <RichText
                    className={styles.row2Place}
                    data-name="Place"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="Place 2"
                    text={place2}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <motion.p
                        className="text-body-1"
                        dir="auto"
                        style={{ "--df-text-color": "var(--token-6a6056)" }}
                      >
                        Place 2
                      </motion.p>
                    </>
                  </RichText>
                  <RichText
                    className={styles.row2Time}
                    data-name="Time"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="Time 2"
                    text={time2}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <motion.p className="text-lead" dir="auto">
                        Time 2
                      </motion.p>
                    </>
                  </RichText>
                </motion.div>
                <motion.div
                  className={styles.row3}
                  data-border
                  data-name="Row 3"
                  layoutDependency={layoutDependency}
                  layoutId="Row 3"
                >
                  <RichText
                    className={styles.row3Place}
                    data-name="Place"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="Place 3"
                    text={place3}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <motion.p
                        className="text-body-1"
                        dir="auto"
                        style={{ "--df-text-color": "var(--token-6a6056)" }}
                      >
                        Place 3
                      </motion.p>
                    </>
                  </RichText>
                  <RichText
                    className={styles.row3Time}
                    data-name="Time"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="Time 3"
                    text={time3}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <motion.p className="text-lead" dir="auto">
                        Time 3
                      </motion.p>
                    </>
                  </RichText>
                </motion.div>
                {visible !== false && (
                  <motion.div
                    className={styles.row4}
                    data-border
                    data-name="Row 4"
                    layoutDependency={layoutDependency}
                    layoutId="Row 4"
                  >
                    <RichText
                      className={styles.row4Place}
                      data-name="Place"
                      fonts={["Inter"]}
                      layoutDependency={layoutDependency}
                      layoutId="Place 4"
                      text={place4}
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <>
                        <motion.p
                          className="text-body-1"
                          dir="auto"
                          style={{ "--df-text-color": "var(--token-6a6056)" }}
                        >
                          <motion.span style={{ "--df-text-color": "var(--token-6a6056)" }}>
                            Place 3
                          </motion.span>
                        </motion.p>
                      </>
                    </RichText>
                    <RichText
                      className={styles.row4Time}
                      data-name="Time"
                      fonts={["Inter"]}
                      layoutDependency={layoutDependency}
                      layoutId="Time 4"
                      text={time4}
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <>
                        <motion.p className="text-lead" dir="auto">
                          Time 3
                        </motion.p>
                      </>
                    </RichText>
                  </motion.div>
                )}
              </motion.div>
              {showMap !== false && (
                <ComponentViewportProvider>
                  <SmartComponentScopedContainer
                    className={styles.map}
                    data-name="Map"
                    isAuthoredByUser
                    isModuleExternal
                    layoutDependency={layoutDependency}
                    layoutId="GoogleMaps container"
                    name="Map"
                    nodeId="Map"
                    rendersWithMotion
                    scopeId="GettingHere"
                  >
                    <GoogleMaps
                      borderRadius={0}
                      bottomLeftRadius={0}
                      bottomRightRadius={0}
                      coordinates={zingGardensBombolulu}
                      height="100%"
                      id="GoogleMaps"
                      isMixedBorderRadius={false}
                      layoutId="GoogleMaps"
                      name="Map"
                      style={{ height: "100%", width: "100%" }}
                      topLeftRadius={0}
                      topRightRadius={0}
                      width="100%"
                      zoom={mapZoom}
                    />
                  </SmartComponentScopedContainer>
                </ComponentViewportProvider>
              )}
              <motion.div
                className={styles.links}
                data-name="Links"
                layoutDependency={layoutDependency}
                layoutId="Links"
              >
                <ComponentViewportProvider
                  height={26}
                  y={
                    viewportY +
                    642.6 +
                    (Math.max(simdomValue3 + 400, 1000) - 400 - simdomValue3) / 2 +
                    (simdomValue3 - simdomValue2 - 96) / 2 +
                    simdomValue +
                    simdomValue1
                  }
                  {...addPropertyOverrides(
                    {
                      Tablet: {
                        y:
                          viewportY +
                          522.6 +
                          (Math.max(simdomValue3 + 160, 1000) - 160 - simdomValue3) / 2 +
                          (simdomValue3 - simdomValue2 - 96) / 2 +
                          simdomValue +
                          simdomValue1,
                      },
                      Phone: {
                        y:
                          viewportY +
                          874.6 +
                          (Math.max(simdomValue5 + 120, 0) - simdomValue5 - 120) / 2 +
                          simdomValue +
                          simdomValue4,
                      },
                    },
                    baseVariant,
                    gestureVariant,
                  )}
                >
                  <SmartComponentScopedContainer
                    className={styles.link2}
                    data-name="Link 2"
                    layoutDependency={layoutDependency}
                    layoutId="Link 2 container"
                    name="Link 2"
                    rendersWithMotion
                  >
                    <Button
                      label={link2Label}
                      height="100%"
                      color="var(--token-1c1713-alt)"
                      layoutId="Link 2"
                      name="Link 2"
                      onLabelChange={setLink2Label}
                      width="100%"
                      link={link2}
                    />
                  </SmartComponentScopedContainer>
                </ComponentViewportProvider>
              </motion.div>
            </MotionDivWithFX>
            {isDisplayed2(cardOnLeft !== false) && (
              <motion.div
                className={styles.spacer}
                data-name="Spacer"
                layoutDependency={layoutDependency}
                layoutId="Spacer"
              />
            )}
          </motion.div>
        </MotionSectionWithBreakWindow>
      </motion.div>
    </VariantScope>
  );
});

const GettingHere = withFonts(Component) as typeof Component;
export default GettingHere;

GettingHere.displayName = "Getting here";

GettingHere.defaultProps = { height: 1158.95, width: 1200 };

addFonts(GettingHere, [...GoogleMapsFonts, ...ButtonFonts], { supportsExplicitInterCodegen: true });

GettingHere.loader = {
  load: (props, context) => {
    return runTasksWithYield([() => forwardLoader(Button, {}, context)], context);
  },
};
