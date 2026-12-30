"use client";

import styles from "./header.module.css";
import {
  addFonts,
  addPropertyOverrides,
  ComponentViewportProvider,
  createLayoutDependency,
  cx,
  forwardLoader,
  getFonts,
  runTasksWithYield,
  SmartComponentScopedContainer,
  useComponentViewport,
  useFallbackRef,
  useVariantState,
  VariantScope,
  withCodeBoundaryForOverrides,
  withFonts,
} from "@/deframer";
import { motion } from "motion/react";
import * as React from "react";
import { withHeaderTone } from "@/code/header-tone";
import { withMenuTrigger } from "@/code/menu-motion";
import Button from "@/components/button";
import Logo from "@/vendor/q0-j-tyiyqp";

const MotionDivWithMenuTrigger = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withMenuTrigger,
  scopeId: "Header",
});
const LogoFonts = getFonts(Logo);
const MotionDivWithHeaderTone = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withHeaderTone,
  scopeId: "Header",
});
const ButtonFonts = getFonts(Button);
const MotionDivWithHeaderTone3 = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withHeaderTone,
  scopeId: "Header",
});

const cycleOrder = ["Desktop", "Tablet", "Phone"];

const variantClassNames = { Phone: styles.phone, Tablet: styles.tablet };

const transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" } as const;

const transition2 = { bounce: 0.2, delay: 0, duration: 0.3, type: "spring" } as const;

const animation = {
  opacity: 0.6,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1.1,
  skewX: 0,
  skewY: 0,
  transition: transition2,
} as const;

const getProps = ({ height, id, width, ...props }: any) => ({
  ...props,
  variant: props.variant ?? "Desktop",
});

export interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Tablet" | "Phone";
  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

const Component = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const componentViewport = useComponentViewport();
  const viewportY = componentViewport?.y || 0;

  const { style, className, layoutId, variant, ...restProps } = getProps(props);

  const { baseVariant, classNames, gestureHandlers, gestureVariant, variants } = useVariantState({
    cycleOrder,
    defaultVariant: "Desktop",
    ref: refBinding,
    variant,
    variantClassNames,
  });

  const layoutDependency = createLayoutDependency(props, variants);

  const isDisplayed = () => {
    if (baseVariant === "Phone") return false;
    return true;
  };

  return (
    <VariantScope layoutGroup={layoutId ?? defaultLayoutId} animate={variants} transition={transition1}>
      <motion.header
        {...restProps}
        {...gestureHandlers}
        className={cx(styles.header, styles.root, className, classNames)}
        data-name={baseVariant}
        layoutDependency={layoutDependency}
        layoutId="Desktop"
        ref={refBinding}
        style={style}
      >
        <motion.nav
          aria-label="Main"
          className={styles.row}
          data-name="Row"
          layoutDependency={layoutDependency}
          layoutId="Row"
        >
          <MotionDivWithHeaderTone
            className={styles.left}
            data-name="Left"
            layoutDependency={layoutDependency}
            layoutId="Left"
          >
            <motion.div
              className={styles.actions}
              data-name="Actions"
              layoutDependency={layoutDependency}
              layoutId="Actions"
              style={{
                borderBottomLeftRadius: 14,
                borderBottomRightRadius: 14,
                borderTopLeftRadius: 14,
                borderTopRightRadius: 14,
              }}
            >
              <motion.div
                className={styles.outline}
                data-border
                data-name="Outline"
                layoutDependency={layoutDependency}
                layoutId="Outline"
                style={{
                  borderBottomLeftRadius: 2,
                  borderBottomRightRadius: 2,
                  borderTopLeftRadius: 2,
                  borderTopRightRadius: 2,
                  opacity: 0.6,
                }}
              />
              <MotionDivWithMenuTrigger
                aria-label="Open menu"
                className={styles.menuTrigger}
                data-name="Menu trigger"
                layoutDependency={layoutDependency}
                layoutId="Menu trigger"
                whileHover={animation}
              >
                <motion.div
                  className={styles.menuMark}
                  data-border
                  data-name="Menu mark"
                  layoutDependency={layoutDependency}
                  layoutId="Menu mark"
                />
              </MotionDivWithMenuTrigger>
              <ComponentViewportProvider
                height={54}
                width="145px"
                y={viewportY + 25}
                {...addPropertyOverrides(
                  {
                    Phone: { height: 41, width: "111px", y: viewportY + 17.5 },
                    Tablet: { y: viewportY + 19 },
                  },
                  baseVariant,
                  gestureVariant,
                )}
              >
                <SmartComponentScopedContainer
                  className={styles.logo}
                  layoutDependency={layoutDependency}
                  layoutId="Logo container"
                  rendersWithMotion
                >
                  <Logo
                    height="100%"
                    id="Logo"
                    layoutId="Logo"
                    style={{ height: "100%", width: "100%" }}
                    width="100%"
                  />
                </SmartComponentScopedContainer>
              </ComponentViewportProvider>
            </motion.div>
          </MotionDivWithHeaderTone>
          <MotionDivWithHeaderTone3
            className={styles.right}
            data-name="Right"
            layoutDependency={layoutDependency}
            layoutId="Right"
          >
            {/* <ComponentViewportProvider
              height={26}
              y={viewportY + 39}
              {...addPropertyOverrides(
                { Phone: { y: viewportY + 25 }, Tablet: { y: viewportY + 33 } },
                baseVariant,
                gestureVariant,
              )}
            >
              <SmartComponentScopedContainer
                className={styles.bookRoomButton}
                data-name="Book room button"
                layoutDependency={layoutDependency}
                layoutId="Book room button container"
                name="Book room button"
                rendersWithMotion
              >
                <Button
                  label="Book room"
                  height="100%"
                  color="var(--token-fbf5ec)"
                  layoutId="Book room button"
                  name="Book room button"
                  width="100%"
                  link="https://wa.me/0111369122"
                  {...addPropertyOverrides({ Phone: { label: "Book" } }, baseVariant, gestureVariant)}
                />
              </SmartComponentScopedContainer>
            </ComponentViewportProvider> */}
            {isDisplayed() && (
              <ComponentViewportProvider
                height={26}
                y={viewportY + 39}
                {...addPropertyOverrides({ Tablet: { y: viewportY + 33 } }, baseVariant, gestureVariant)}
              >
                <SmartComponentScopedContainer
                  className={styles.bookTableButton}
                  data-name="Book table button"
                  layoutDependency={layoutDependency}
                  layoutId="Book table button container"
                  name="Book table button"
                  rendersWithMotion
                >
                  <Button
                    label="Have a Question? Chat with Us "
                    height="100%"
                    color="var(--token-fbf5ec)"
                    layoutId="Book table button"
                    name="Book table button"
                    width="100%"
                    link="wa.link/bambaholdings"
                  />
                </SmartComponentScopedContainer>
              </ComponentViewportProvider>
            )}
          </MotionDivWithHeaderTone3>
        </motion.nav>
      </motion.header>
    </VariantScope>
  );
});

const Header = withFonts(Component) as typeof Component;
export default Header;

Header.displayName = "Header";

Header.defaultProps = { height: 104, width: 1200 };

addFonts(Header, [...LogoFonts, ...ButtonFonts], { supportsExplicitInterCodegen: true });

Header.loader = {
  load: (props, context) => {
    return runTasksWithYield(
      [() => forwardLoader(Logo, {}, context), () => forwardLoader(Button, {}, context)],
      context,
    );
  },
};
