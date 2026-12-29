"use client";

import "@/styles/fonts/inter.css";
import styles from "./meal.module.css";
import {
  createLayoutDependency,
  cx,
  RichText,
  useFallbackRef,
  useVariantState,
  VariantScope,
} from "@/deframer";
import { motion } from "motion/react";
import * as React from "react";
import * as caption from "@/styles/text/caption";
import * as lead from "@/styles/text/lead";

const transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" } as const;

const getProps = ({ height, id, meal, time, width, onMealChange, onTimeChange, ...props }: any) => ({
  ...props,
  time: time ?? "8 to 11",
  meal: meal ?? "Breakfast",
});

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  meal?: string;
  time?: string;
  variant?: string;

  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;

  // Given by instances, though the component no longer has them (unused).
  name?: any;
}

const Meal = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const { style, className, layoutId, variant, meal, time, ...restProps } = getProps(props);

  const { classNames, gestureHandlers, variants } = useVariantState({
    defaultVariant: "Meal",
    ref: refBinding,
    variant,
  });

  const layoutDependency = createLayoutDependency(props, variants);

  const scopingClassNames = cx(styles.meal, caption.className, lead.className);

  return (
    <VariantScope layoutGroup={layoutId ?? defaultLayoutId} animate={variants} transition={transition1}>
      <motion.div
        {...restProps}
        {...gestureHandlers}
        className={cx(scopingClassNames, styles.root, className, classNames)}
        data-name="Meal"
        layoutDependency={layoutDependency}
        layoutId="Meal"
        ref={refBinding}
        style={style}
      >
        <RichText
          className={styles.text}
          data-name="Meal"
          fonts={["Inter"]}
          layoutDependency={layoutDependency}
          layoutId="Meal 2"
          text={meal}
          verticalAlignment="top"
          withExternalLayout
        >
          <>
            <motion.p className="text-caption" dir="auto">
              Meal
            </motion.p>
          </>
        </RichText>
        <RichText
          className={styles.time}
          data-name="Time"
          fonts={["Inter"]}
          layoutDependency={layoutDependency}
          layoutId="Time"
          text={time}
          verticalAlignment="top"
          withExternalLayout
        >
          <>
            <motion.p className="text-lead" dir="auto">
              Time
            </motion.p>
          </>
        </RichText>
      </motion.div>
    </VariantScope>
  );
});

export default Meal;

Meal.displayName = "Meal";

Meal.defaultProps = { height: 200, width: 200 };
