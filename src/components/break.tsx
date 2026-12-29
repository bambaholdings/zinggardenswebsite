"use client";

import "@/styles/fonts/inter.css";
import styles from "./break.module.css";
import {
  createLayoutDependency,
  cx,
  getLoadingLazyAtYPosition,
  Image as Image1,
  RichText,
  toResponsiveImage,
  useComponentViewport,
  useFallbackRef,
  useVariantState,
  VariantScope,
  withCodeBoundaryForOverrides,
} from "@/deframer";
import { motion } from "motion/react";
import * as React from "react";
import { withBreakPhoto, withBreakWindow } from "@/vendor/break-photo";
import * as h2 from "@/styles/text/h2";

const Image1WithBreakPhoto = withCodeBoundaryForOverrides(Image1, {
  nodeId: "Image1",
  override: withBreakPhoto,
  scopeId: "Break",
});
const MotionDivWithBreakWindow = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: withBreakWindow,
  scopeId: "Break",
});

const transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" } as const;

const animation = { opacity: 0.001, rotate: 0, scale: 1, skewX: 0, skewY: 3, x: 0, y: 16 };

const transition2 = { delay: 0.08, duration: 0.9, ease: [0.25, 1, 0.5, 1], type: "tween" } as const;

const textEffect = {
  effect: animation,
  repeat: false,
  startDelay: 0,
  threshold: 0.9,
  tokenization: "word",
  transition: transition2,
  trigger: "onInView",
  type: "appear",
} as const;

const textEffect1 = {
  effect: animation,
  repeat: false,
  startDelay: 0.3,
  threshold: 0.9,
  tokenization: "word",
  transition: transition2,
  trigger: "onInView",
  type: "appear",
} as const;

const getProps = ({
  height,
  id,
  line1,
  line2,
  photo,
  shade,
  showLine2,
  width,
  onLine1Change,
  onLine2Change,
  onShadeChange,
  onShowLine2Change,
  ...props
}: any) => ({
  ...props,
  line2: line2 ?? "least of all you.",
  line1: line1 ?? "Nothing here is in a hurry,",
  showLine2: showLine2 ?? true,
  photo: photo ?? {
    pixelHeight: 1575,
    pixelWidth: 2100,
    src: "https://framerusercontent.com/images/5vee9xiOJdpW2z5lL0UazxZPMfk.jpeg?width=2100&height=1575",
    srcSet:
      "https://framerusercontent.com/images/5vee9xiOJdpW2z5lL0UazxZPMfk.jpeg?scale-down-to=512&width=2100&height=1575 512w,https://framerusercontent.com/images/5vee9xiOJdpW2z5lL0UazxZPMfk.jpeg?scale-down-to=1024&width=2100&height=1575 1024w,https://framerusercontent.com/images/5vee9xiOJdpW2z5lL0UazxZPMfk.jpeg?scale-down-to=2048&width=2100&height=1575 2048w,https://framerusercontent.com/images/5vee9xiOJdpW2z5lL0UazxZPMfk.jpeg?width=2100&height=1575 2100w",
  },
  shade: shade ?? 0.75,
});

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  photo?: {
    src: string;
    srcSet?: string;
    alt?: string;
    pixelWidth?: number;
    pixelHeight?: number;
    positionX?: string;
    positionY?: string;
  };
  line1?: string;
  line2?: string;
  showLine2?: boolean;
  shade?: number;
  variant?: string;

  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;

  // Given by instances, though the component no longer has them (unused).
  name?: any;
}

const Break = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const componentViewport = useComponentViewport();
  const viewportWidth = componentViewport?.width || "100vw";
  const viewportY = componentViewport?.y || 0;

  const { style, className, layoutId, variant, photo, line1, line2, showLine2, shade, ...restProps } =
    getProps(props);

  const { classNames, gestureHandlers, variants } = useVariantState({
    defaultVariant: "Break",
    ref: refBinding,
    variant,
  });

  const layoutDependency = createLayoutDependency(props, variants);

  const scopingClassNames = cx(styles.break, h2.className);

  return (
    <VariantScope layoutGroup={layoutId ?? defaultLayoutId} animate={variants} transition={transition1}>
      <motion.div
        {...restProps}
        {...gestureHandlers}
        className={cx(scopingClassNames, styles.root, className, classNames)}
        data-name="Break"
        layoutDependency={layoutDependency}
        layoutId="Break"
        ref={refBinding}
        style={style}
      >
        <MotionDivWithBreakWindow
          className={styles.window}
          data-name="Window"
          layoutDependency={layoutDependency}
          layoutId="Window"
          style={{ backgroundColor: "var(--token-281d14)" }}
        >
          <Image1WithBreakPhoto
            background={{
              alt: "",
              fit: "fill",
              loading: getLoadingLazyAtYPosition(viewportY),
              pixelHeight: 1575,
              pixelWidth: 2100,
              sizes: viewportWidth,
              ...toResponsiveImage(photo),
            }}
            className={styles.photo}
            data-name="Photo"
            layoutDependency={layoutDependency}
            layoutId="Photo"
          />
          <motion.div
            className={styles.shade}
            data-name="Shade"
            layoutDependency={layoutDependency}
            layoutId="Shade"
            style={{ opacity: shade }}
          />
          <motion.div
            className={styles.lines}
            data-name="Lines"
            layoutDependency={layoutDependency}
            layoutId="Lines"
          >
            <RichText
              className={styles.line}
              data-name="Line 1"
              effect={textEffect}
              fonts={["Inter"]}
              layoutDependency={layoutDependency}
              layoutId="Line 1"
              text={line1}
              verticalAlignment="top"
              withExternalLayout
            >
              <>
                <motion.h2
                  className="text-h2"
                  dir="auto"
                  style={{ "--df-text-alignment": "center", "--df-text-color": "var(--token-fbf5ec)" }}
                >
                  Line 1
                </motion.h2>
              </>
            </RichText>
            {showLine2 !== false && (
              <RichText
                className={styles.line2}
                data-name="Line 2"
                effect={textEffect1}
                fonts={["Inter"]}
                layoutDependency={layoutDependency}
                layoutId="Line 2"
                text={line2}
                verticalAlignment="top"
                withExternalLayout
              >
                <>
                  <motion.p
                    className="text-h2"
                    dir="auto"
                    style={{ "--df-text-alignment": "center", "--df-text-color": "var(--token-fbf5ec)" }}
                  >
                    Line 2
                  </motion.p>
                </>
              </RichText>
            )}
          </motion.div>
        </MotionDivWithBreakWindow>
      </motion.div>
    </VariantScope>
  );
});

export default Break;

Break.displayName = "Break";

Break.defaultProps = { height: 900, width: 1200 };
