"use client";

import {
  addFonts,
  addPropertyOverrides,
  ComponentViewportProvider,
  createLayoutDependency,
  cx,
  forwardLoader,
  getFonts,
  getFontsFromSharedStyle,
  getLoadingLazyAtYPosition,
  Image as Image1,
  Link,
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
  withCSS,
  withFX,
} from "@/deframer";
import { motion } from "motion/react";
import * as React from "react";
import { withLandWindow, withPinnedLand } from "@/vendor/footer-ground";
import HeroName from "@/vendor/hero-name";
import { withMenuUnderline } from "@/code/menu-motion";
import * as sharedStyle3 from "@/vendor/f-oo-cuk-si3";
import * as caption from "@/styles/text/caption";
import * as h2 from "@/styles/text/h2";
import * as lead from "@/styles/text/lead";
import * as body1 from "@/styles/text/body-1";
import Button from "@/components/button";

const ButtonFonts = getFonts(Button);
const MotionDivWithFX = withFX(motion.div);
const MotionDivWithMenuUnderline = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withMenuUnderline,
  scopeId: "FooterGround",
});
const MotionDivWithMenuUnderline5 = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withMenuUnderline,
  scopeId: "FooterGround",
});
const MotionDivWithMenuUnderline6 = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withMenuUnderline,
  scopeId: "FooterGround",
});
const MotionDivWithMenuUnderline7 = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withMenuUnderline,
  scopeId: "FooterGround",
});
const HeroNameFonts = getFonts(HeroName);
const MotionDivWithPinnedLand = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withPinnedLand,
  scopeId: "FooterGround",
});
const MotionDivWithLandWindow = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withLandWindow,
  scopeId: "FooterGround",
});

const cycleOrder = ["Desktop", "Tablet", "Phone"];

const serializationHash = "df-fhTdY";

const variantClassNames = { Phone: "df-v-1cda4lu", Tablet: "df-v-164y2zc", Desktop: "framer-v-1txatgt" };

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

const transition2 = { delay: 0, duration: 0.8, ease: [0.33, 1, 0.68, 1], type: "tween" } as const;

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

const transition3 = { delay: 0.12, duration: 0.8, ease: [0.33, 1, 0.68, 1], type: "tween" } as const;

const animation2 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition3,
  x: 0,
  y: 24,
} as const;

const getProps = ({
  addressLine1,
  addressLine2,
  copyright,
  description,
  email,
  firstButton,
  heading,
  height,
  id,
  name1,
  phone,
  photo,
  place,
  secondButton,
  width,
  onAddressLine1Change,
  onAddressLine2Change,
  onCopyrightChange,
  onDescriptionChange,
  onEmailChange,
  onHeadingChange,
  onName1Change,
  onPhoneChange,
  onPlaceChange,
  ...props
}: any) => ({
  ...props,
  email: email ?? "info@bambaholdings.co.ke",
  firstButton: firstButton ?? "WhatsApp us",
  copyright: copyright ?? "© 2026 Zing Gardens. All rights reserved. Managed by Bamba Holdings Limited.",
  name1: name1 ?? "ZING GARDENS",
  secondButton: secondButton ?? "Write to us",
  heading: heading ?? "Plan your event",
  photo: photo ?? {
    pixelHeight: 1006,
    pixelWidth: 1792,
    src: "https://framerusercontent.com/images/F14TkS0IO5emz5zxh7JbczodFI.jpeg?width=1792&height=1006",
    srcSet:
      "https://framerusercontent.com/images/F14TkS0IO5emz5zxh7JbczodFI.jpeg?scale-down-to=512&width=1792&height=1006 512w,https://framerusercontent.com/images/F14TkS0IO5emz5zxh7JbczodFI.jpeg?scale-down-to=1024&width=1792&height=1006 1024w,https://framerusercontent.com/images/F14TkS0IO5emz5zxh7JbczodFI.jpeg?width=1792&height=1006 1792w",
  },
  place: place ?? "Bombululu VOK (behind  Brookside Milk Depo), Mombasa",
  addressLine1: addressLine1 ?? "Off Nyali Road, VOK",
  addressLine2: addressLine2 ?? "Bombolulu, Mombasa",
  description: description ?? "Sunlit courtyards and tented lawns in Mombasa, built for gatherings all year.",
  variant: props.variant ?? "Desktop",
  phone: phone ?? "+254 185 143932",
});

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Tablet" | "Phone";
  heading?: string;
  description?: string;
  firstButton?: string;
  firstLink?: string;
  secondButton?: string;
  secondLink?: string;
  addressLine1?: string;
  addressLine2?: string;
  phone?: string;
  phoneLink?: string;
  email?: string;
  emailLink?: string;
  instagramLink?: string;
  tikTokLink?: string;
  place?: string;
  copyright?: string;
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
    heading,
    description,
    firstButton: externalFirstButton,
    onFirstButtonChange: setExternalFirstButton,
    firstLink,
    secondButton: externalSecondButton,
    onSecondButtonChange: setExternalSecondButton,
    secondLink,
    addressLine1,
    addressLine2,
    phone,
    phoneLink,
    email,
    emailLink,
    instagramLink,
    tikTokLink,
    place,
    copyright,
    photo,
    name1,
    ...restProps
  } = getProps(props);

  const [firstButton, setFirstButton] = useStateVariable(externalFirstButton, setExternalFirstButton);

  const [secondButton, setSecondButton] = useStateVariable(externalSecondButton, setExternalSecondButton);

  const { baseVariant, classNames, gestureHandlers, gestureVariant, variants } = useVariantState({
    cycleOrder,
    defaultVariant: "Desktop",
    ref: refBinding,
    variant,
    variantClassNames,
  });

  const layoutDependency = createLayoutDependency(props, variants);

  const scopingClassNames = cx(
    serializationHash,
    h2.className,
    body1.className,
    lead.className,
    sharedStyle3.className,
    caption.className,
  );

  return (
    <VariantScope layoutGroup={layoutId ?? defaultLayoutId} animate={variants} transition={transition1}>
      <motion.footer
        {...restProps}
        {...gestureHandlers}
        className={cx(scopingClassNames, "df-1txatgt", className, classNames)}
        data-name={baseVariant}
        layoutDependency={layoutDependency}
        layoutId="Desktop"
        ref={refBinding}
        style={{ backgroundColor: "var(--token-f5f2ee)", ...style }}
      >
        <motion.div
          className="df-2pvpz"
          data-name="Head"
          layoutDependency={layoutDependency}
          layoutId="Head"
          style={{ backgroundColor: "var(--token-f5f2ee)" }}
        >
          <motion.div
            className="df-1hoxrdc"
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
              __fx_threshold={0.2}
              __perspectiveFX={false}
              __smartComponentFX
              __targetOpacity={1}
              className="df-byy5jx"
              data-name="Invite"
              layoutDependency={layoutDependency}
              layoutId="Invite"
            >
              <Image1
                background={{
                  alt: "",
                  fit: "fill",
                  intrinsicHeight: 480,
                  intrinsicWidth: 1024,
                  loading: getLoadingLazyAtYPosition(viewportY + 150),
                  pixelHeight: 480,
                  pixelWidth: 1024,
                  sizes: "239px",
                  src: "https://framerusercontent.com/images/QjR1IA92tDZwRBq70QduDVW1ycM.svg?width=1024&height=480",
                  srcSet:
                    "https://framerusercontent.com/images/QjR1IA92tDZwRBq70QduDVW1ycM.svg?scale-down-to=512&width=1024&height=480 512w,https://framerusercontent.com/images/QjR1IA92tDZwRBq70QduDVW1ycM.svg?width=1024&height=480 1024w",
                }}
                className="df-q4eh56"
                layoutDependency={layoutDependency}
                layoutId="image"
                {...addPropertyOverrides(
                  {
                    Phone: {
                      background: {
                        alt: "",
                        fit: "fill",
                        intrinsicHeight: 480,
                        intrinsicWidth: 1024,
                        loading: getLoadingLazyAtYPosition(viewportY + 60),
                        pixelHeight: 480,
                        pixelWidth: 1024,
                        sizes: "161px",
                        src: "https://framerusercontent.com/images/QjR1IA92tDZwRBq70QduDVW1ycM.svg?width=1024&height=480",
                        srcSet:
                          "https://framerusercontent.com/images/QjR1IA92tDZwRBq70QduDVW1ycM.svg?scale-down-to=512&width=1024&height=480 512w,https://framerusercontent.com/images/QjR1IA92tDZwRBq70QduDVW1ycM.svg?width=1024&height=480 1024w",
                      },
                    },
                    Tablet: {
                      background: {
                        alt: "",
                        fit: "fill",
                        intrinsicHeight: 480,
                        intrinsicWidth: 1024,
                        loading: getLoadingLazyAtYPosition(viewportY + 80),
                        pixelHeight: 480,
                        pixelWidth: 1024,
                        sizes: "239px",
                        src: "https://framerusercontent.com/images/QjR1IA92tDZwRBq70QduDVW1ycM.svg?width=1024&height=480",
                        srcSet:
                          "https://framerusercontent.com/images/QjR1IA92tDZwRBq70QduDVW1ycM.svg?scale-down-to=512&width=1024&height=480 512w,https://framerusercontent.com/images/QjR1IA92tDZwRBq70QduDVW1ycM.svg?width=1024&height=480 1024w",
                      },
                    },
                  },
                  baseVariant,
                  gestureVariant,
                )}
              />
              <motion.div
                className="df-qtmtwh"
                data-name="Text"
                layoutDependency={layoutDependency}
                layoutId="Text"
              >
                <motion.div
                  className="df-13tem56"
                  data-name="Copy"
                  layoutDependency={layoutDependency}
                  layoutId="Copy"
                >
                  <RichText
                    className="df-pvxtea"
                    data-name="Heading"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="Heading"
                    text={heading}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <motion.h2
                        className="text-h2"
                        dir="auto"
                        style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                      >
                        Heading
                      </motion.h2>
                    </>
                  </RichText>
                  <RichText
                    className="df-otp11u"
                    data-name="Description"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="Description"
                    text={description}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <motion.p
                        className="text-body-1"
                        dir="auto"
                        style={{ "--df-text-alignment": "start", "--df-text-color": "var(--token-6a6056)" }}
                      >
                        Five rooms around a pool in the olive groves, open from April to October.
                      </motion.p>
                    </>
                  </RichText>
                </motion.div>
                <motion.div
                  className="df-15xaxi0"
                  data-name="Actions"
                  layoutDependency={layoutDependency}
                  layoutId="Actions"
                >
                  <ComponentViewportProvider
                    height={26}
                    y={viewportY + 529.6}
                    {...addPropertyOverrides(
                      { Phone: { y: viewportY + 417.6 }, Tablet: { y: viewportY + 459.6 } },
                      baseVariant,
                      gestureVariant,
                    )}
                  >
                    <SmartComponentScopedContainer
                      className="df-rba0d9-container"
                      data-name="First button"
                      layoutDependency={layoutDependency}
                      layoutId="First button container"
                      name="First button"
                      rendersWithMotion
                    >
                      <Button
                        label={firstButton}
                        height="100%"
                        color="var(--token-1c1713-alt)"
                        layoutId="First button"
                        name="First button"
                        onLabelChange={setFirstButton}
                        width="100%"
                        link={firstLink}
                      />
                    </SmartComponentScopedContainer>
                  </ComponentViewportProvider>
                  <ComponentViewportProvider
                    height={26}
                    y={viewportY + 529.6}
                    {...addPropertyOverrides(
                      { Phone: { y: viewportY + 417.6 }, Tablet: { y: viewportY + 459.6 } },
                      baseVariant,
                      gestureVariant,
                    )}
                  >
                    <SmartComponentScopedContainer
                      className="df-r6p07k-container"
                      data-name="Second button"
                      layoutDependency={layoutDependency}
                      layoutId="Second button container"
                      name="Second button"
                      rendersWithMotion
                    >
                      <Button
                        label={secondButton}
                        height="100%"
                        color="var(--token-1c1713-alt)"
                        layoutId="Second button"
                        name="Second button"
                        onLabelChange={setSecondButton}
                        width="100%"
                        link={secondLink}
                      />
                    </SmartComponentScopedContainer>
                  </ComponentViewportProvider>
                </motion.div>
              </motion.div>
            </MotionDivWithFX>
            <MotionDivWithFX
              __fx_animate={{ transition: transition3 }}
              __fx_animateOnce
              __fx_enter={animation}
              __fx_exit={animation2}
              __fx_styleAppearEffectEnabled
              __fx_threshold={0.2}
              __perspectiveFX={false}
              __smartComponentFX
              __targetOpacity={1}
              className="df-1d0741e"
              data-name="Columns"
              layoutDependency={layoutDependency}
              layoutId="Columns"
            >
              <motion.div
                className="df-brf3d5"
                data-name="Visit"
                layoutDependency={layoutDependency}
                layoutId="Visit"
              >
                <RichText
                  className="df-xjhdbg"
                  data-name="Column title"
                  fonts={["Inter"]}
                  layoutDependency={layoutDependency}
                  layoutId="Column title"
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <motion.p
                      className="text-lead"
                      dir="auto"
                      style={{ "--df-text-color": "var(--token-6a6056)" }}
                    >
                      Visit
                    </motion.p>
                  </>
                </RichText>
                <motion.div
                  className="df-19otv3u"
                  data-name="Details"
                  layoutDependency={layoutDependency}
                  layoutId="Details"
                >
                  <RichText
                    className="df-rridoq"
                    data-name="Address line 1"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="Address line 1"
                    text={addressLine1}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <motion.p
                        className="text-body-1"
                        dir="auto"
                        style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                      >
                        Address line 1
                      </motion.p>
                    </>
                  </RichText>
                  <RichText
                    className="df-gatu1q"
                    data-name="Address line 2"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="Address line 2"
                    text={addressLine2}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <motion.p
                        className="text-body-1"
                        dir="auto"
                        style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                      >
                        Address line 2
                      </motion.p>
                    </>
                  </RichText>
                  <Link href={phoneLink} motionChild nodeId="Phone">
                    <motion.a
                      className="df-xwgq0b df-1jax8qf"
                      data-name="Phone"
                      layoutDependency={layoutDependency}
                      layoutId="Phone"
                    >
                      <RichText
                        className="df-69ix3w"
                        data-name="Label"
                        fonts={["Inter"]}
                        layoutDependency={layoutDependency}
                        layoutId="Label"
                        text={phone}
                        verticalAlignment="top"
                        withExternalLayout
                      >
                        <>
                          <motion.p
                            className="text-body-1"
                            dir="auto"
                            style={{
                              "--df-text-alignment": "start",
                              "--df-text-color": "var(--token-1c1713-alt)",
                            }}
                          >
                            +39 080 432 1790
                          </motion.p>
                        </>
                      </RichText>
                      <MotionDivWithMenuUnderline
                        className="df-503ar3"
                        data-name="Underline"
                        layoutDependency={layoutDependency}
                        layoutId="Underline"
                        style={{ backgroundColor: "var(--token-1c1713-alt)", opacity: 0 }}
                      />
                    </motion.a>
                  </Link>
                  <Link href={emailLink} motionChild nodeId="Email">
                    <motion.a
                      className="df-h6a83s df-1jax8qf"
                      data-name="Email"
                      layoutDependency={layoutDependency}
                      layoutId="Email"
                    >
                      <RichText
                        className="df-10z7sfz"
                        data-name="Label"
                        fonts={["Inter"]}
                        layoutDependency={layoutDependency}
                        layoutId="Label 2"
                        text={email}
                        verticalAlignment="top"
                        withExternalLayout
                      >
                        <>
                          <motion.p
                            className="text-body-1"
                            dir="auto"
                            style={{
                              "--df-text-alignment": "start",
                              "--df-text-color": "var(--token-1c1713-alt)",
                            }}
                          >
                            <Link
                              href="info@bambaholdings.co.ke"
                              motionChild
                              nodeId="link"
                              openInNewTab
                              relValues={[]}
                              smoothScroll={false}
                            >
                              <motion.a className="df-styles-preset-ycqauz">
                                info@bambaholdings.co.ke
                              </motion.a>
                            </Link>
                          </motion.p>
                        </>
                      </RichText>
                      <MotionDivWithMenuUnderline5
                        className="df-vdzz1p"
                        data-name="Underline"
                        layoutDependency={layoutDependency}
                        layoutId="Underline 2"
                        style={{ backgroundColor: "var(--token-1c1713-alt)", opacity: 0 }}
                      />
                    </motion.a>
                  </Link>
                </motion.div>
              </motion.div>
              <motion.div
                className="df-18ogyo"
                data-name="Follow"
                layoutDependency={layoutDependency}
                layoutId="Follow"
              >
                <RichText
                  className="df-1g6p3ve"
                  data-name="Column title"
                  fonts={["Inter"]}
                  layoutDependency={layoutDependency}
                  layoutId="Column title 2"
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <motion.p
                      className="text-lead"
                      dir="auto"
                      style={{ "--df-text-color": "var(--token-6a6056)" }}
                    >
                      Follow
                    </motion.p>
                  </>
                </RichText>
                <motion.div
                  className="df-1xal0gv"
                  data-name="Links"
                  layoutDependency={layoutDependency}
                  layoutId="Links"
                >
                  <Link href={instagramLink} motionChild nodeId="Instagram" openInNewTab>
                    <motion.a
                      className="df-1ucgmxu df-1jax8qf"
                      data-name="Instagram"
                      layoutDependency={layoutDependency}
                      layoutId="Instagram"
                    >
                      <RichText
                        className="df-1p5yn7c"
                        data-name="Label"
                        fonts={["Inter"]}
                        layoutDependency={layoutDependency}
                        layoutId="Label 3"
                        verticalAlignment="top"
                        withExternalLayout
                      >
                        <>
                          <motion.p
                            className="text-body-1"
                            dir="auto"
                            style={{
                              "--df-text-alignment": "start",
                              "--df-text-color": "var(--token-1c1713-alt, rgb(28, 23, 19))",
                            }}
                          >
                            <Link
                              href="https://www.instagram.com/zinggardens"
                              motionChild
                              nodeId="link"
                              openInNewTab
                              relValues={[]}
                              smoothScroll={false}
                            >
                              <motion.a className="df-styles-preset-ycqauz">Instagram</motion.a>
                            </Link>
                          </motion.p>
                        </>
                      </RichText>
                      <MotionDivWithMenuUnderline6
                        className="df-1jmudfx"
                        data-name="Underline"
                        layoutDependency={layoutDependency}
                        layoutId="Underline 3"
                        style={{ backgroundColor: "var(--token-1c1713-alt)", opacity: 0 }}
                      />
                    </motion.a>
                  </Link>
                  <Link href={tikTokLink} motionChild nodeId="Instagram" openInNewTab>
                    <motion.a
                      className="df-k4pa3g df-1jax8qf"
                      data-name="Instagram"
                      layoutDependency={layoutDependency}
                      layoutId="Instagram 2"
                    >
                      <RichText
                        className="df-18gqpp0"
                        data-name="Label"
                        fonts={["Inter"]}
                        layoutDependency={layoutDependency}
                        layoutId="Label 4"
                        verticalAlignment="top"
                        withExternalLayout
                      >
                        <>
                          <motion.p
                            className="text-body-1"
                            dir="auto"
                            style={{
                              "--df-text-alignment": "start",
                              "--df-text-color": "var(--token-1c1713-alt)",
                            }}
                          >
                            <Link
                              href="https://www.tiktok.com/@zinggardens"
                              motionChild
                              nodeId="link"
                              openInNewTab
                              relValues={[]}
                              smoothScroll={false}
                            >
                              <motion.a className="df-styles-preset-ycqauz">TikTok</motion.a>
                            </Link>
                          </motion.p>
                        </>
                      </RichText>
                      <MotionDivWithMenuUnderline7
                        className="df-1su7tjv"
                        data-name="Underline"
                        layoutDependency={layoutDependency}
                        layoutId="Underline 4"
                        style={{ backgroundColor: "var(--token-1c1713-alt)", opacity: 0 }}
                      />
                    </motion.a>
                  </Link>
                </motion.div>
              </motion.div>
            </MotionDivWithFX>
          </motion.div>
        </motion.div>
        <MotionDivWithLandWindow
          className="df-1vgq6yb"
          data-name="Land"
          layoutDependency={layoutDependency}
          layoutId="Land"
        >
          <MotionDivWithPinnedLand
            className="df-1105yfn"
            data-name="Pinned"
            layoutDependency={layoutDependency}
            layoutId="Pinned"
          >
            <Image1
              background={{
                alt: "Old olive trees at dusk under a peach sky",
                fit: "fill",
                loading: getLoadingLazyAtYPosition(viewportY + 675.6),
                pixelHeight: 1006,
                pixelWidth: 1792,
                sizes: viewportWidth,
                ...toResponsiveImage(photo),
                ...{ positionX: "center", positionY: "center" },
              }}
              className="df-1xyf05o"
              data-name="Photo"
              layoutDependency={layoutDependency}
              layoutId="Photo"
              {...addPropertyOverrides(
                {
                  Phone: {
                    background: {
                      alt: "Old olive trees at dusk under a peach sky",
                      fit: "fill",
                      loading: getLoadingLazyAtYPosition(viewportY + 727.68),
                      pixelHeight: 1006,
                      pixelWidth: 1792,
                      sizes: viewportWidth,
                      ...toResponsiveImage(photo),
                      ...{ positionX: "center", positionY: "center" },
                    },
                  },
                  Tablet: {
                    background: {
                      alt: "Old olive trees at dusk under a peach sky",
                      fit: "fill",
                      loading: getLoadingLazyAtYPosition(viewportY + 797.68),
                      pixelHeight: 1006,
                      pixelWidth: 1792,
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
            <motion.div
              className="df-7dv2pz"
              data-name="Shade"
              layoutDependency={layoutDependency}
              layoutId="Shade"
              style={{
                background:
                  "linear-gradient(0deg, var(--token-1e160f-60) 0%, var(--token-1e160f-60) 24%, var(--token-1e160f-30) 52%, var(--token-1e160f-0) 80%)",
              }}
            />
            <ComponentViewportProvider>
              <SmartComponentScopedContainer
                className="df-6rr4gi-container"
                data-name="Name"
                isAuthoredByUser
                layoutDependency={layoutDependency}
                layoutId="HeroName container"
                name="Name"
                nodeId="Name"
                rendersWithMotion
                scopeId="FooterGround"
              >
                <HeroName
                  color="var(--token-fbf5ec)"
                  delay={0.3}
                  distance={240}
                  duration={0.9}
                  font={{
                    fontFamily: '"Cormorant Garamond", "Cormorant Garamond Placeholder", serif',
                    fontStyle: "normal",
                    fontWeight: 300,
                    letterSpacing: "0.04em",
                    lineHeight: "0.8em",
                  }}
                  height="100%"
                  id="HeroName2"
                  layoutId="HeroName2"
                  name="Name"
                  rise={110}
                  stagger={0.08}
                  style={{ maxWidth: "100%", width: "100%" }}
                  tag="p"
                  text={name1}
                  trigger="end"
                  width="100%"
                />
              </SmartComponentScopedContainer>
            </ComponentViewportProvider>
            <motion.div
              className="df-1cfskeu"
              data-name="Small print"
              layoutDependency={layoutDependency}
              layoutId="Small print"
            >
              <motion.div
                className="df-138yc53"
                data-name="Place"
                layoutDependency={layoutDependency}
                layoutId="Place"
              >
                <RichText
                  className="df-ng27ln"
                  data-name="Place"
                  fonts={["Inter"]}
                  layoutDependency={layoutDependency}
                  layoutId="Place 2"
                  text={place}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <motion.p
                      className="text-caption"
                      dir="auto"
                      style={{ "--df-text-color": "var(--token-fbf5ec)" }}
                    >
                      Place
                    </motion.p>
                  </>
                </RichText>
              </motion.div>
              <motion.div
                className="df-34cv18"
                data-name="Legal"
                layoutDependency={layoutDependency}
                layoutId="Legal"
              >
                <RichText
                  className="df-bv8c8e"
                  data-name="Copyright"
                  fonts={["Inter"]}
                  layoutDependency={layoutDependency}
                  layoutId="Copyright"
                  text={copyright}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <motion.p
                      className="text-caption"
                      dir="auto"
                      style={{ "--df-text-color": "var(--token-fbf5ec)" }}
                    >
                      Copyright
                    </motion.p>
                  </>
                </RichText>
              </motion.div>
            </motion.div>
          </MotionDivWithPinnedLand>
        </MotionDivWithLandWindow>
      </motion.footer>
    </VariantScope>
  );
});

const css = [
  ".df-fhTdY.df-1jax8qf, .df-fhTdY .df-1jax8qf { display: block; }",
  ".df-fhTdY.df-1txatgt { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }",
  ".df-fhTdY .df-2pvpz { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 150px 40px 120px 40px; position: relative; width: 100%; z-index: 1; }",
  ".df-fhTdY .df-1hoxrdc { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 340px; height: min-content; justify-content: flex-start; max-width: 1440px; padding: 0px; position: relative; width: 100%; }",
  ".df-fhTdY .df-byy5jx { align-content: flex-start; align-items: flex-start; display: flex; flex: 2 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }",
  ".df-fhTdY .df-q4eh56 { flex: none; height: 97px; position: relative; width: 239px; }",
  ".df-fhTdY .df-qtmtwh { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 36px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }",
  ".df-fhTdY .df-13tem56 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }",
  ".df-fhTdY .df-pvxtea { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }",
  ".df-fhTdY .df-otp11u { --df-text-wrap-override: balance; flex: none; height: auto; max-width: 440px; position: relative; width: 100%; }",
  ".df-fhTdY .df-15xaxi0 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }",
  ".df-fhTdY .df-rba0d9-container, .df-fhTdY .df-r6p07k-container { flex: none; height: auto; position: relative; width: auto; }",
  ".df-fhTdY .df-1d0741e { display: grid; flex: 3 0 0px; gap: 40px 32px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 1px; }",
  ".df-fhTdY .df-brf3d5, .df-fhTdY .df-18ogyo { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; justify-self: start; padding: 0px; position: relative; width: 100%; }",
  ".df-fhTdY .df-xjhdbg, .df-fhTdY .df-rridoq, .df-fhTdY .df-gatu1q, .df-fhTdY .df-69ix3w, .df-fhTdY .df-10z7sfz, .df-fhTdY .df-1g6p3ve, .df-fhTdY .df-1p5yn7c, .df-fhTdY .df-18gqpp0, .df-fhTdY .df-ng27ln, .df-fhTdY .df-bv8c8e { flex: none; height: auto; position: relative; white-space: pre; width: auto; }",
  ".df-fhTdY .df-19otv3u, .df-fhTdY .df-1xal0gv { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }",
  ".df-fhTdY .df-xwgq0b { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; text-decoration: none; width: min-content; }",
  ".df-fhTdY .df-503ar3, .df-fhTdY .df-vdzz1p, .df-fhTdY .df-1jmudfx, .df-fhTdY .df-1su7tjv { bottom: 2px; flex: none; height: 1px; left: 0px; pointer-events: none; position: absolute; right: 0px; }",
  ".df-fhTdY .df-h6a83s, .df-fhTdY .df-1ucgmxu, .df-fhTdY .df-k4pa3g { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; text-decoration: none; width: 100%; }",
  ".df-fhTdY .df-1vgq6yb { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 720px; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 0; }",
  ".df-fhTdY .df-1105yfn { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: 100%; justify-content: flex-end; left: 0px; padding: 0px 40px 32px 40px; position: absolute; top: 0px; width: 100%; }",
  ".df-fhTdY .df-1xyf05o, .df-fhTdY .df-7dv2pz { flex: none; height: 100%; left: 0px; position: absolute; top: 0px; width: 100%; }",
  ".df-fhTdY .df-6rr4gi-container { flex: none; height: auto; max-width: 1440px; position: relative; width: 100%; }",
  ".df-fhTdY .df-1cfskeu { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; max-width: 1440px; padding: 0px; position: relative; width: 100%; }",
  ".df-fhTdY .df-138yc53 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }",
  ".df-fhTdY .df-34cv18 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }",
  ".df-fhTdY.df-v-164y2zc.df-1txatgt { width: 810px; }",
  ".df-fhTdY.df-v-164y2zc .df-2pvpz { padding: 80px 40px 80px 40px; }",
  ".df-fhTdY.df-v-164y2zc .df-1hoxrdc { flex-direction: column; gap: 56px; }",
  ".df-fhTdY.df-v-164y2zc .df-byy5jx, .df-fhTdY.df-v-164y2zc .df-1d0741e, .df-fhTdY.df-v-1cda4lu .df-byy5jx { flex: none; width: 100%; }",
  ".df-fhTdY.df-v-164y2zc .df-1vgq6yb { height: 560px; }",
  ".df-fhTdY.df-v-1cda4lu.df-1txatgt { width: 390px; }",
  ".df-fhTdY.df-v-1cda4lu .df-2pvpz { padding: 60px 20px 60px 20px; }",
  ".df-fhTdY.df-v-1cda4lu .df-1hoxrdc { flex-direction: column; gap: 48px; }",
  ".df-fhTdY.df-v-1cda4lu .df-q4eh56 { height: 75px; width: 161px; }",
  ".df-fhTdY.df-v-1cda4lu .df-1d0741e { flex: none; grid-auto-rows: min-content; grid-template-rows: repeat(1, min-content); width: 100%; }",
  ".df-fhTdY.df-v-1cda4lu .df-1vgq6yb { height: 520px; }",
  ".df-fhTdY.df-v-1cda4lu .df-1105yfn { gap: 24px; padding: 0px 20px 24px 20px; }",
  ".df-fhTdY.df-v-1cda4lu .df-1cfskeu { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 16px; justify-content: flex-start; }",
  ".df-fhTdY.df-v-1cda4lu .df-34cv18 { flex-wrap: wrap; gap: 8px 20px; width: 100%; }",
  ...h2.css,
  ...body1.css,
  ...lead.css,
  ...sharedStyle3.css,
  ...caption.css,
];

const FooterGround = withCSS(Component, css, "df-fhTdY") as typeof Component;
export default FooterGround;

FooterGround.displayName = "Footer Ground";

FooterGround.defaultProps = { height: 1314.1, width: 1200 };

addFonts(
  FooterGround,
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
    ...ButtonFonts,
    ...HeroNameFonts,
    ...getFontsFromSharedStyle(h2.fonts),
    ...getFontsFromSharedStyle(body1.fonts),
    ...getFontsFromSharedStyle(lead.fonts),
    ...getFontsFromSharedStyle(sharedStyle3.fonts),
    ...getFontsFromSharedStyle(caption.fonts),
  ],
  { supportsExplicitInterCodegen: true },
);

FooterGround.loader = {
  load: (props, context) => {
    return runTasksWithYield([() => forwardLoader(Button, {}, context)], context);
  },
};
