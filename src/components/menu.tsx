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
  useComponentViewport,
  useFallbackRef,
  useVariantState,
  VariantScope,
  withCodeBoundaryForOverrides,
  withCSS,
  withMappedReactProps,
} from "@/deframer";
import { motion } from "motion/react";
import * as React from "react";
import X from "@/icons/x";
import {
  withMenuClose,
  withMenuDim,
  withMenuHoverPhoto,
  withMenuItem,
  withMenuPhoto,
  withMenuSheet,
  withMenuUnderline,
  withMenuZoom,
} from "@/code/menu-motion";
import * as caption from "@/styles/text/caption";
import * as sharedStyle from "@/vendor/y5g-rj0-b-rg";
import * as lead from "@/styles/text/lead";
import * as body1 from "@/styles/text/body-1";
import Button, * as ButtonInfo from "@/components/button";

const MotionDivWithMenuDim = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withMenuDim,
  scopeId: "Menu",
});
const XFonts = getFonts(X);
const MotionButtonWithMenuClose = withCodeBoundaryForOverrides(motion.button, {
  nodeId: "layer",
  override: withMenuClose,
  scopeId: "Menu",
});
const ButtonFonts = getFonts(Button);
const ButtonWithMenuItem = withCodeBoundaryForOverrides(Button, {
  nodeId: "Button",
  override: withMenuItem,
  scopeId: "Menu",
});
const ButtonWithMenuItemtl9xi4WithMappedReactProps1v1ipky = withMappedReactProps(
  ButtonWithMenuItem,
  ButtonInfo,
);
const MotionDivWithMenuUnderline = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withMenuUnderline,
  scopeId: "Menu",
});
const MotionDivWithMenuUnderline3 = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withMenuUnderline,
  scopeId: "Menu",
});
const MotionDivWithMenuItem = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withMenuItem,
  scopeId: "Menu",
});
const RichTextWithMenuItem = withCodeBoundaryForOverrides(RichText, {
  nodeId: "RichText",
  override: withMenuItem,
  scopeId: "Menu",
});
const Image1WithMenuZoom = withCodeBoundaryForOverrides(Image1, {
  nodeId: "Image1",
  override: withMenuZoom,
  scopeId: "Menu",
});
const MotionDivWithMenuHoverPhoto = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withMenuHoverPhoto,
  scopeId: "Menu",
});
const MotionDivWithMenuPhoto = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withMenuPhoto,
  scopeId: "Menu",
});
const MotionDivWithMenuSheet = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withMenuSheet,
  scopeId: "Menu",
});

const cycleOrder = ["Desktop", "Tablet", "Phone"];

const serializationHash = "df-UI7tV";

const variantClassNames = { Tablet: "df-v-x4n93g", Desktop: "framer-v-10sb72i", Phone: "df-v-uqcun3" };

const transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" } as const;

const getProps = ({
  address,
  email,
  height,
  id,
  phone,
  width,
  onAddressChange,
  onEmailChange,
  onPhoneChange,
  ...props
}: any) => ({
  ...props,
  phone: phone ?? "+254 185 143932",
  address: address ?? "Bombululu VOK (behind  Brookside Milk Depo), Mombasa, Kenya.",
  email: email ?? "resavations@bambaholdings.co.ke",
  variant: props.variant ?? "Desktop",
});

export interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Tablet" | "Phone";
  email?: string;
  phone?: string;
  address?: string;
  emailLink?: string;
  phoneLink?: string;
  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

const Component = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const componentViewport = useComponentViewport();
  const viewportWidth = componentViewport?.width || "100vw";
  const viewportY = componentViewport?.y || 0;

  const { style, className, layoutId, variant, email, phone, address, emailLink, phoneLink, ...restProps } =
    getProps(props);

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
    sharedStyle.className,
    lead.className,
    body1.className,
    caption.className,
  );

  const isDisplayed = () => {
    if (baseVariant === "Phone") return false;
    return true;
  };

  return (
    <VariantScope layoutGroup={layoutId ?? defaultLayoutId} animate={variants} transition={transition1}>
      <motion.div
        {...restProps}
        {...gestureHandlers}
        aria-label="Menu"
        className={cx(scopingClassNames, "df-10sb72i", className, classNames)}
        data-name={baseVariant}
        layoutDependency={layoutDependency}
        layoutId="Desktop"
        ref={refBinding}
        style={style}
      >
        <MotionDivWithMenuDim
          className="df-5gxetg"
          data-name="Dim"
          layoutDependency={layoutDependency}
          layoutId="Dim"
          style={{ backgroundColor: "var(--token-1e160f-30)" }}
        />
        <MotionDivWithMenuSheet
          className="df-9pzyg8"
          data-name="Sheet"
          layoutDependency={layoutDependency}
          layoutId="Sheet"
          style={{ backgroundColor: "var(--token-d7d4cc)" }}
        >
          <motion.div
            className="df-lo831d"
            data-name="Content"
            layoutDependency={layoutDependency}
            layoutId="Content"
          >
            <motion.div
              className="df-1b3g0cr"
              data-name="Top bar"
              layoutDependency={layoutDependency}
              layoutId="Top bar"
            >
              <MotionButtonWithMenuClose
                aria-label="Close menu"
                className="df-r2n4k7"
                data-name="Close"
                data-reset="button"
                layoutDependency={layoutDependency}
                layoutId="Close"
              >
                <motion.div
                  className="df-1bnfmiy"
                  data-border
                  data-name="Outline"
                  layoutDependency={layoutDependency}
                  layoutId="Outline"
                  style={{
                    "--border-bottom-width": "1px",
                    "--border-color": "var(--token-1c1713-alt)",
                    "--border-left-width": "1px",
                    "--border-right-width": "1px",
                    "--border-style": "solid",
                    "--border-top-width": "1px",
                    borderBottomLeftRadius: 2,
                    borderBottomRightRadius: 2,
                    borderTopLeftRadius: 2,
                    borderTopRightRadius: 2,
                    opacity: 0.42,
                  }}
                />
                <X
                  animated
                  className="df-1kdsmwj"
                  layoutDependency={layoutDependency}
                  layoutId="X"
                  style={{ "--fill-opacity": 0, "--color": "var(--token-1c1713-alt)", "--stroke-width": 1.5 }}
                />
                <RichText
                  className="df-11ehdw3"
                  fonts={["Inter"]}
                  layoutDependency={layoutDependency}
                  layoutId="text"
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <motion.p
                      className="df-styles-preset-1jmd83m"
                      dir="auto"
                      style={{ "--df-text-alignment": "start", "--df-text-color": "var(--token-1c1713-alt)" }}
                    >
                      Close
                    </motion.p>
                  </>
                </RichText>
              </MotionButtonWithMenuClose>
              <ComponentViewportProvider
                height={26}
                y={viewportY + 39}
                {...addPropertyOverrides(
                  { Tablet: { y: viewportY + 33 }, Phone: { y: viewportY + 25 } },
                  baseVariant,
                  gestureVariant,
                )}
              >
                <SmartComponentScopedContainer
                  className="df-tl9xi4-container"
                  data-name="Book room button"
                  layoutDependency={layoutDependency}
                  layoutId="Book room button 2 container"
                  name="Book room button"
                  rendersWithMotion
                >
                  <ButtonWithMenuItemtl9xi4WithMappedReactProps1v1ipky
                    label="Chat on WhatsApp"
                    height="100%"
                    id="uA9YL5LBg"
                    color="var(--token-1c1713-alt)"
                    layoutId="Book room button 2"
                    name="Book room button"
                    width="100%"
                    link="wa.link/bambaholdings"
                  />
                </SmartComponentScopedContainer>
              </ComponentViewportProvider>
            </motion.div>
            <motion.div
              className="df-20gg80"
              data-name="Footer"
              layoutDependency={layoutDependency}
              layoutId="Footer"
            >
              <MotionDivWithMenuItem
                className="df-7oohan"
                data-name="Write or call"
                layoutDependency={layoutDependency}
                layoutId="Write or call"
              >
                <motion.div
                  className="df-33kp8d"
                  data-name="Line 1"
                  layoutDependency={layoutDependency}
                  layoutId="Line 1"
                >
                  <RichText
                    children={
                      <>
                        <motion.p
                          className="text-lead"
                          dir="auto"
                          style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                        >
                          <motion.span style={{ "--df-text-color": "var(--token-1c1713-alt)" }}>
                            Write to
                          </motion.span>
                        </motion.p>
                      </>
                    }
                    className="df-1v99nig"
                    data-name="Write to"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="Write to"
                    verticalAlignment="top"
                    withExternalLayout
                    {...addPropertyOverrides(
                      {
                        Tablet: {
                          children: (
                            <>
                              <motion.p
                                className="text-body-1"
                                dir="auto"
                                style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                              >
                                Write to
                              </motion.p>
                            </>
                          ),
                        },
                        Phone: {
                          children: (
                            <>
                              <motion.p
                                className="text-body-1"
                                dir="auto"
                                style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                              >
                                Write to
                              </motion.p>
                            </>
                          ),
                        },
                      },
                      baseVariant,
                      gestureVariant,
                    )}
                  />
                  <Link href={emailLink} motionChild nodeId="Email">
                    <motion.a
                      className="df-1gxyi8z df-1jwbgbm"
                      data-name="Email"
                      layoutDependency={layoutDependency}
                      layoutId="Email"
                    >
                      <RichText
                        children={
                          <>
                            <motion.p
                              className="text-lead"
                              dir="auto"
                              style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                            >
                              <motion.span style={{ "--df-text-color": "var(--token-1c1713-alt)" }}>
                                stay@calce.it
                              </motion.span>
                            </motion.p>
                          </>
                        }
                        className="df-15ba67e"
                        data-name="Label"
                        fonts={["Inter"]}
                        layoutDependency={layoutDependency}
                        layoutId="Label"
                        text={email}
                        verticalAlignment="top"
                        withExternalLayout
                        {...addPropertyOverrides(
                          {
                            Tablet: {
                              children: (
                                <>
                                  <motion.p
                                    className="text-body-1"
                                    dir="auto"
                                    style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                                  >
                                    resavations@bambaholdings.co.ke
                                  </motion.p>
                                </>
                              ),
                            },
                            Phone: {
                              children: (
                                <>
                                  <motion.p
                                    className="text-body-1"
                                    dir="auto"
                                    style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                                  >
                                    resavations@bambaholdings.co.ke
                                  </motion.p>
                                </>
                              ),
                            },
                          },
                          baseVariant,
                          gestureVariant,
                        )}
                      />
                      <motion.div
                        className="df-1vr8cug"
                        data-name="Rule"
                        layoutDependency={layoutDependency}
                        layoutId="Rule"
                        style={{ backgroundColor: "var(--token-1c1713-40)" }}
                      />
                      <MotionDivWithMenuUnderline
                        className="df-1okjcnl"
                        data-name="Underline"
                        layoutDependency={layoutDependency}
                        layoutId="Underline"
                        style={{ backgroundColor: "var(--token-1c1713-alt)", opacity: 0 }}
                      />
                    </motion.a>
                  </Link>
                </motion.div>
                <motion.div
                  className="df-gddw90"
                  data-name="Line 2"
                  layoutDependency={layoutDependency}
                  layoutId="Line 2"
                >
                  <RichText
                    children={
                      <>
                        <motion.p
                          className="text-lead"
                          dir="auto"
                          style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                        >
                          <motion.span style={{ "--df-text-color": "var(--token-1c1713-alt)" }}>
                            or call
                          </motion.span>
                        </motion.p>
                      </>
                    }
                    className="df-14lhdu8"
                    data-name="or call"
                    fonts={["Inter"]}
                    layoutDependency={layoutDependency}
                    layoutId="or call"
                    verticalAlignment="top"
                    withExternalLayout
                    {...addPropertyOverrides(
                      {
                        Tablet: {
                          children: (
                            <>
                              <motion.p
                                className="text-body-1"
                                dir="auto"
                                style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                              >
                                or call
                              </motion.p>
                            </>
                          ),
                        },
                        Phone: {
                          children: (
                            <>
                              <motion.p
                                className="text-body-1"
                                dir="auto"
                                style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                              >
                                or call
                              </motion.p>
                            </>
                          ),
                        },
                      },
                      baseVariant,
                      gestureVariant,
                    )}
                  />
                  <motion.div
                    className="df-1vu2y3v"
                    data-name="Phone and stop"
                    layoutDependency={layoutDependency}
                    layoutId="Phone and stop"
                  >
                    <Link href={phoneLink} motionChild nodeId="Phone">
                      <motion.a
                        className="df-v6u6vw df-1jwbgbm"
                        data-name="Phone"
                        layoutDependency={layoutDependency}
                        layoutId="Phone"
                      >
                        <RichText
                          children={
                            <>
                              <motion.p
                                className="text-lead"
                                dir="auto"
                                style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                              >
                                <motion.span style={{ "--df-text-color": "var(--token-1c1713-alt)" }}>
                                  +39 080 432 1790
                                </motion.span>
                              </motion.p>
                            </>
                          }
                          className="df-veo8eb"
                          data-name="Label"
                          fonts={["Inter"]}
                          layoutDependency={layoutDependency}
                          layoutId="Label 2"
                          text={phone}
                          verticalAlignment="top"
                          withExternalLayout
                          {...addPropertyOverrides(
                            {
                              Tablet: {
                                children: (
                                  <>
                                    <motion.p
                                      className="text-body-1"
                                      dir="auto"
                                      style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                                    >
                                      +254 185 143932
                                    </motion.p>
                                  </>
                                ),
                              },
                              Phone: {
                                children: (
                                  <>
                                    <motion.p
                                      className="text-body-1"
                                      dir="auto"
                                      style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                                    >
                                      +254 185 143932
                                    </motion.p>
                                  </>
                                ),
                              },
                            },
                            baseVariant,
                            gestureVariant,
                          )}
                        />
                        <motion.div
                          className="df-myuhnf"
                          data-name="Rule"
                          layoutDependency={layoutDependency}
                          layoutId="Rule 2"
                          style={{ backgroundColor: "var(--token-1c1713-40)" }}
                        />
                        <MotionDivWithMenuUnderline3
                          className="df-1w5s9uc"
                          data-name="Underline"
                          layoutDependency={layoutDependency}
                          layoutId="Underline 2"
                          style={{ backgroundColor: "var(--token-1c1713-alt)", opacity: 0 }}
                        />
                      </motion.a>
                    </Link>
                    <RichText
                      className="df-1wd1hjp"
                      data-name="Full stop"
                      fonts={["Inter"]}
                      layoutDependency={layoutDependency}
                      layoutId="Full stop"
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <>
                        <motion.p
                          className="text-lead"
                          dir="auto"
                          style={{ "--df-text-color": "var(--token-1c1713-alt)" }}
                        >
                          <motion.span style={{ "--df-text-color": "var(--token-1c1713-alt)" }}>
                            .
                          </motion.span>
                        </motion.p>
                      </>
                    </RichText>
                  </motion.div>
                </motion.div>
              </MotionDivWithMenuItem>
              <RichTextWithMenuItem
                __fromCanvasComponent
                className="df-1xy4bbq"
                data-name="Address"
                fonts={["Inter"]}
                layoutDependency={layoutDependency}
                layoutId="Address"
                text={address}
                verticalAlignment="top"
                withExternalLayout
              >
                <>
                  <motion.p
                    className="text-caption"
                    dir="auto"
                    style={{ "--df-text-color": "var(--token-6a6056)" }}
                  >
                    <motion.span style={{ "--df-text-color": "var(--token-6a6056)" }}>
                      Contrada Calce, Valle d’Itria, Puglia
                    </motion.span>
                  </motion.p>
                </>
              </RichTextWithMenuItem>
            </motion.div>
          </motion.div>
          {isDisplayed() && (
            <MotionDivWithMenuPhoto
              className="df-1y7fj9n"
              data-name="Photo"
              layoutDependency={layoutDependency}
              layoutId="Photo"
            >
              <Image1WithMenuZoom
                background={{
                  alt: "",
                  fit: "fill",
                  intrinsicHeight: 2304,
                  intrinsicWidth: 1728,
                  loading: getLoadingLazyAtYPosition(viewportY),
                  pixelHeight: 2304,
                  pixelWidth: 1728,
                  sizes: `max(${viewportWidth} / 2, 1px)`,
                  src: "https://framerusercontent.com/images/7xBlvxAJajEqDRwRfdETQkLM5c.jpeg?scale-down-to=2048&width=1728&height=2304",
                }}
                className="df-ervp7l"
                data-name="Default photo"
                layoutDependency={layoutDependency}
                layoutId="Default photo"
              />
              <MotionDivWithMenuHoverPhoto
                className="df-13s8mi1"
                data-name="Hover photo"
                layoutDependency={layoutDependency}
                layoutId="Hover photo"
              />
            </MotionDivWithMenuPhoto>
          )}
        </MotionDivWithMenuSheet>
      </motion.div>
    </VariantScope>
  );
});

const css = [
  ".df-UI7tV.df-1jwbgbm, .df-UI7tV .df-1jwbgbm { display: block; }",
  ".df-UI7tV.df-10sb72i { height: 900px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1440px; }",
  ".df-UI7tV .df-5gxetg, .df-UI7tV .df-ervp7l { flex: none; height: 100%; left: 0px; position: absolute; top: 0px; width: 100%; }",
  ".df-UI7tV .df-9pzyg8 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: flex-start; left: 0px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: absolute; top: 0px; width: 100%; }",
  ".df-UI7tV .df-lo831d { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: 100%; justify-content: space-between; padding: 0px 60px 56px 60px; position: relative; width: 1px; }",
  ".df-UI7tV .df-1b3g0cr { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: 104px; justify-content: space-between; padding: 0px; position: relative; width: 100%; }",
  ".df-UI7tV .df-r2n4k7 { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: 46px; justify-content: flex-start; padding: 0px 22px 0px 18px; position: relative; width: min-content; }",
  ".df-UI7tV .df-1bnfmiy, .df-UI7tV .df-13s8mi1 { flex: none; height: 100%; left: 0px; pointer-events: none; position: absolute; top: 0px; width: 100%; }",
  ".df-UI7tV .df-1kdsmwj { flex: none; height: auto; position: relative; width: 16px; }",
  ".df-UI7tV .df-11ehdw3, .df-UI7tV .df-1v99nig, .df-UI7tV .df-15ba67e, .df-UI7tV .df-14lhdu8, .df-UI7tV .df-veo8eb, .df-UI7tV .df-1wd1hjp, .df-UI7tV .df-1xy4bbq { flex: none; height: auto; position: relative; white-space: pre; width: auto; }",
  ".df-UI7tV .df-tl9xi4-container { flex: none; height: auto; position: relative; width: auto; }",
  ".df-UI7tV .df-20gg80 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }",
  ".df-UI7tV .df-7oohan { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }",
  ".df-UI7tV .df-33kp8d, .df-UI7tV .df-gddw90 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }",
  ".df-UI7tV .df-1gxyi8z, .df-UI7tV .df-v6u6vw { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 0px 1px 0px; position: relative; text-decoration: none; width: min-content; }",
  ".df-UI7tV .df-1vr8cug, .df-UI7tV .df-myuhnf { bottom: 0px; flex: none; height: 1px; left: 0px; pointer-events: none; position: absolute; right: 0px; }",
  ".df-UI7tV .df-1okjcnl, .df-UI7tV .df-1w5s9uc { bottom: 0px; flex: none; height: 1px; pointer-events: none; position: absolute; right: 0px; width: 100%; }",
  ".df-UI7tV .df-1vu2y3v { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }",
  ".df-UI7tV .df-1y7fj9n { flex: 1 0 0px; height: 100%; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; }",
  ".df-UI7tV.df-v-x4n93g.df-10sb72i { height: 1080px; width: 810px; }",
  ".df-UI7tV.df-v-x4n93g .df-lo831d { padding: 0px 40px 48px 40px; }",
  ".df-UI7tV.df-v-x4n93g .df-1b3g0cr { height: 92px; }",
  ".df-UI7tV.df-v-x4n93g .df-1xy4bbq { white-space: pre-wrap; width: 365px; word-break: break-word; word-wrap: break-word; }",
  ".df-UI7tV.df-v-uqcun3.df-10sb72i { height: 844px; width: 390px; }",
  ".df-UI7tV.df-v-uqcun3 .df-lo831d { padding: 0px 20px 40px 20px; }",
  ".df-UI7tV.df-v-uqcun3 .df-1b3g0cr { height: 76px; }",
  ".df-UI7tV.df-v-uqcun3 .df-r2n4k7 { gap: 10px; height: 42px; padding: 0px 16px 0px 14px; }",
  ".df-UI7tV.df-v-uqcun3 .df-20gg80 { gap: 8px; }",
  ".df-UI7tV.df-v-uqcun3 .df-33kp8d, .df-UI7tV.df-v-uqcun3 .df-gddw90 { gap: 4px; }",
  ".df-UI7tV.df-v-uqcun3 .df-1xy4bbq { white-space: pre-wrap; width: 350px; word-break: break-word; word-wrap: break-word; }",
  ...sharedStyle.css,
  ...lead.css,
  ...body1.css,
  ...caption.css,
  '.df-UI7tV[data-border="true"]::after, .df-UI7tV [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }',
];

const Menu = withCSS(Component, css, "df-UI7tV") as typeof Component;
export default Menu;

Menu.displayName = "Menu";

Menu.defaultProps = { height: 900, width: 1440 };

addFonts(
  Menu,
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
    ...XFonts,
    ...ButtonFonts,
    ...getFontsFromSharedStyle(sharedStyle.fonts),
    ...getFontsFromSharedStyle(lead.fonts),
    ...getFontsFromSharedStyle(body1.fonts),
    ...getFontsFromSharedStyle(caption.fonts),
  ],
  { supportsExplicitInterCodegen: true },
);

Menu.loader = {
  load: (props, context) => {
    return runTasksWithYield([() => forwardLoader(Button, {}, context)], context);
  },
};
