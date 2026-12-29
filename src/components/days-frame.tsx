"use client";

import "@/styles/fonts/newsreader.css";
import "@/styles/fonts/hanken-grotesk.css";
import styles from "./days-frame.module.css";
import {
  ComponentViewportProvider,
  createLayoutDependency,
  cx,
  SmartComponentScopedContainer,
  toResponsiveImage,
  useFallbackRef,
  useVariantState,
  VariantScope,
} from "@/deframer";
import { motion } from "motion/react";
import * as React from "react";
import DaysFrame from "@/vendor/days-frame";

const transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" } as const;

const getProps = ({
  day1Photo,
  day1Place,
  day1Title,
  day2Photo,
  day2Place,
  day2Title,
  day3Photo,
  day3Place,
  day3Title,
  day4Photo,
  day4Place,
  day4Title,
  day5Photo,
  day5Place,
  day5Title,
  day6Photo,
  day6Place,
  day6Title,
  daysShown,
  height,
  id,
  width,
  onDay1PlaceChange,
  onDay1TitleChange,
  onDay2PlaceChange,
  onDay2TitleChange,
  onDay3PlaceChange,
  onDay3TitleChange,
  onDay4PlaceChange,
  onDay4TitleChange,
  onDay5PlaceChange,
  onDay5TitleChange,
  onDay6PlaceChange,
  onDay6TitleChange,
  onDaysShownChange,
  ...props
}: any) => ({
  ...props,
  day5Place: day5Place ?? "A five minute walk from the house",
  day2Photo: day2Photo ?? {
    pixelHeight: 1600,
    pixelWidth: 2400,
    src: "https://framerusercontent.com/images/sYh8eN7ZxhocHnMQvm2txKQCAEc.webp?width=2400&height=1600",
    srcSet:
      "https://framerusercontent.com/images/sYh8eN7ZxhocHnMQvm2txKQCAEc.webp?scale-down-to=512&width=2400&height=1600 512w,https://framerusercontent.com/images/sYh8eN7ZxhocHnMQvm2txKQCAEc.webp?scale-down-to=1024&width=2400&height=1600 1024w,https://framerusercontent.com/images/sYh8eN7ZxhocHnMQvm2txKQCAEc.webp?scale-down-to=2048&width=2400&height=1600 2048w,https://framerusercontent.com/images/sYh8eN7ZxhocHnMQvm2txKQCAEc.webp?width=2400&height=1600 2400w",
  },
  day4Place: day4Place ?? "Blinds drawn, the house still until five",
  day6Title: day6Title ?? "Night in the courtyard",
  day3Photo: day3Photo ?? {
    pixelHeight: 1600,
    pixelWidth: 2400,
    src: "https://framerusercontent.com/images/UtUZKBWtbnzlJ4C4fEvA19mD3U.webp?width=2400&height=1600",
    srcSet:
      "https://framerusercontent.com/images/UtUZKBWtbnzlJ4C4fEvA19mD3U.webp?scale-down-to=512&width=2400&height=1600 512w,https://framerusercontent.com/images/UtUZKBWtbnzlJ4C4fEvA19mD3U.webp?scale-down-to=1024&width=2400&height=1600 1024w,https://framerusercontent.com/images/UtUZKBWtbnzlJ4C4fEvA19mD3U.webp?scale-down-to=2048&width=2400&height=1600 2048w,https://framerusercontent.com/images/UtUZKBWtbnzlJ4C4fEvA19mD3U.webp?width=2400&height=1600 2400w",
  },
  daysShown: daysShown ?? 6,
  day1Title: day1Title ?? "Morning swim",
  day2Title: day2Title ?? "Olive harvest",
  day1Place: day1Place ?? "The pool is quiet until ten, when breakfast ends",
  day5Title: day5Title ?? "Sunset in the groves",
  day3Title: day3Title ?? "Lunch in the shade",
  day5Photo: day5Photo ?? {
    pixelHeight: 1600,
    pixelWidth: 2400,
    src: "https://framerusercontent.com/images/Uqpj7yEIflI9EPhKfKMgPdcBAOU.webp?width=2400&height=1600",
    srcSet:
      "https://framerusercontent.com/images/Uqpj7yEIflI9EPhKfKMgPdcBAOU.webp?scale-down-to=512&width=2400&height=1600 512w,https://framerusercontent.com/images/Uqpj7yEIflI9EPhKfKMgPdcBAOU.webp?scale-down-to=1024&width=2400&height=1600 1024w,https://framerusercontent.com/images/Uqpj7yEIflI9EPhKfKMgPdcBAOU.webp?scale-down-to=2048&width=2400&height=1600 2048w,https://framerusercontent.com/images/Uqpj7yEIflI9EPhKfKMgPdcBAOU.webp?width=2400&height=1600 2400w",
  },
  day6Photo: day6Photo ?? {
    pixelHeight: 1600,
    pixelWidth: 2400,
    src: "https://framerusercontent.com/images/BqhCesv6A3nWj71xkVHDHFwXg.webp?width=2400&height=1600",
    srcSet:
      "https://framerusercontent.com/images/BqhCesv6A3nWj71xkVHDHFwXg.webp?scale-down-to=512&width=2400&height=1600 512w,https://framerusercontent.com/images/BqhCesv6A3nWj71xkVHDHFwXg.webp?scale-down-to=1024&width=2400&height=1600 1024w,https://framerusercontent.com/images/BqhCesv6A3nWj71xkVHDHFwXg.webp?scale-down-to=2048&width=2400&height=1600 2048w,https://framerusercontent.com/images/BqhCesv6A3nWj71xkVHDHFwXg.webp?width=2400&height=1600 2400w",
  },
  day1Photo: day1Photo ?? {
    pixelHeight: 3000,
    pixelWidth: 2000,
    src: "https://framerusercontent.com/images/hFQY4ZRixJR9ph3DRVCO4VBulo.webp?width=2000&height=3000",
    srcSet:
      "https://framerusercontent.com/images/hFQY4ZRixJR9ph3DRVCO4VBulo.webp?scale-down-to=1024&width=2000&height=3000 682w,https://framerusercontent.com/images/hFQY4ZRixJR9ph3DRVCO4VBulo.webp?scale-down-to=2048&width=2000&height=3000 1365w,https://framerusercontent.com/images/hFQY4ZRixJR9ph3DRVCO4VBulo.webp?width=2000&height=3000 2000w",
  },
  day3Place: day3Place ?? "A long table under the trees, laid at one",
  day4Title: day4Title ?? "The quiet hours",
  day4Photo: day4Photo ?? {
    pixelHeight: 1800,
    pixelWidth: 2400,
    src: "https://framerusercontent.com/images/ySTX17VliXTAxctbo9sfxxciz1Q.webp?width=2400&height=1800",
    srcSet:
      "https://framerusercontent.com/images/ySTX17VliXTAxctbo9sfxxciz1Q.webp?scale-down-to=512&width=2400&height=1800 512w,https://framerusercontent.com/images/ySTX17VliXTAxctbo9sfxxciz1Q.webp?scale-down-to=1024&width=2400&height=1800 1024w,https://framerusercontent.com/images/ySTX17VliXTAxctbo9sfxxciz1Q.webp?scale-down-to=2048&width=2400&height=1800 2048w,https://framerusercontent.com/images/ySTX17VliXTAxctbo9sfxxciz1Q.webp?width=2400&height=1800 2400w",
  },
  day2Place: day2Place ?? "Pick with Marco in the groves every October",
  day6Place: day6Place ?? "Lanterns on old stone, dinner served late",
});

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  day1Photo?: {
    src: string;
    srcSet?: string;
    alt?: string;
    pixelWidth?: number;
    pixelHeight?: number;
    positionX?: string;
    positionY?: string;
  };
  day1Title?: string;
  day1Place?: string;
  day2Photo?: {
    src: string;
    srcSet?: string;
    alt?: string;
    pixelWidth?: number;
    pixelHeight?: number;
    positionX?: string;
    positionY?: string;
  };
  day2Title?: string;
  day2Place?: string;
  day3Photo?: {
    src: string;
    srcSet?: string;
    alt?: string;
    pixelWidth?: number;
    pixelHeight?: number;
    positionX?: string;
    positionY?: string;
  };
  day3Title?: string;
  day3Place?: string;
  day4Photo?: {
    src: string;
    srcSet?: string;
    alt?: string;
    pixelWidth?: number;
    pixelHeight?: number;
    positionX?: string;
    positionY?: string;
  };
  day4Title?: string;
  day4Place?: string;
  day5Photo?: {
    src: string;
    srcSet?: string;
    alt?: string;
    pixelWidth?: number;
    pixelHeight?: number;
    positionX?: string;
    positionY?: string;
  };
  day5Title?: string;
  day5Place?: string;
  day6Photo?: {
    src: string;
    srcSet?: string;
    alt?: string;
    pixelWidth?: number;
    pixelHeight?: number;
    positionX?: string;
    positionY?: string;
  };
  day6Title?: string;
  day6Place?: string;
  daysShown?: number;
  variant?: string;

  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;

  // Given by instances, though the component no longer has them (unused).
  name?: any;
}

const FramerrAv9HlTU1 = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const {
    style,
    className,
    layoutId,
    variant,
    day1Photo,
    day1Title,
    day1Place,
    day2Photo,
    day2Title,
    day2Place,
    day3Photo,
    day3Title,
    day3Place,
    day4Photo,
    day4Title,
    day4Place,
    day5Photo,
    day5Title,
    day5Place,
    day6Photo,
    day6Title,
    day6Place,
    daysShown,
    ...restProps
  } = getProps(props);

  const { classNames, gestureHandlers, variants } = useVariantState({
    defaultVariant: "Days frame",
    ref: refBinding,
    variant,
  });

  const layoutDependency = createLayoutDependency(props, variants);

  return (
    <VariantScope layoutGroup={layoutId ?? defaultLayoutId} animate={variants} transition={transition1}>
      <motion.div
        {...restProps}
        {...gestureHandlers}
        className={cx(styles.daysFrame, styles.root, className, classNames)}
        data-name="Days frame"
        layoutDependency={layoutDependency}
        layoutId="Days frame"
        ref={refBinding}
        style={style}
      >
        <ComponentViewportProvider>
          <SmartComponentScopedContainer
            className={styles.frameStage}
            data-name="Frame stage"
            isAuthoredByUser
            layoutDependency={layoutDependency}
            layoutId="DaysFrameModule container"
            name="Frame stage"
            nodeId="Frame stage"
            rendersWithMotion
            scopeId="DaysFrame"
          >
            <DaysFrame
              blindLanding={30}
              canvasPosition={0}
              cornerSize={24}
              day1Photo={toResponsiveImage(day1Photo)}
              day1Place={day1Place}
              day1Title={day1Title}
              day2Photo={toResponsiveImage(day2Photo)}
              day2Place={day2Place}
              day2Title={day2Title}
              day3Photo={toResponsiveImage(day3Photo)}
              day3Place={day3Place}
              day3Title={day3Title}
              day4Photo={toResponsiveImage(day4Photo)}
              day4Place={day4Place}
              day4Title={day4Title}
              day5Photo={toResponsiveImage(day5Photo)}
              day5Place={day5Place}
              day5Title={day5Title}
              day6Photo={toResponsiveImage(day6Photo)}
              day6Place={day6Place}
              day6Title={day6Title}
              daysShown={daysShown}
              endHold={12}
              frameColor="rgba(251, 245, 236, 0)"
              frameInset={48}
              frameOpacity={0.35}
              height="100%"
              id="DaysFrameModule"
              layoutId="DaysFrameModule"
              minHeight={560}
              name="Frame stage"
              numeralFont={{
                fontFamily: '"Hanken Grotesk", "Hanken Grotesk Placeholder", sans-serif',
                fontSize: "15px",
                fontStyle: "normal",
                fontWeight: 300,
                letterSpacing: "0em",
                lineHeight: "1.45em",
              }}
              phonePlaceSize={17}
              phoneTitleSize={30}
              photoFocus="50 58, 50 60, 50 50, 64 50, 55 50, 50 62"
              photoPush={5}
              placeFont={{
                fontFamily: '"Newsreader", "Newsreader Placeholder", serif',
                fontSize: "24px",
                fontStyle: "normal",
                fontWeight: 300,
                letterSpacing: "-0.005em",
                lineHeight: "1.22em",
              }}
              placeOpacity={0.9}
              ruleGap={0}
              scrollPerDay={0.9}
              shade="var(--token-1e160f-60)"
              shadeSoft="var(--token-1e160f-30)"
              showNumeral
              smoothing={0.12}
              stageColor="var(--token-281d14)"
              startWidth={70}
              style={{ width: "100%" }}
              tabletPlaceSize={22}
              tabletTitleSize={41}
              textColor="var(--token-fbf5ec)"
              titleFont={{
                fontFamily: '"Newsreader", "Newsreader Placeholder", serif',
                fontSize: "52px",
                fontStyle: "normal",
                fontWeight: 300,
                letterSpacing: "-0.015em",
                lineHeight: "1.08em",
              }}
              titleGap={10}
              titleTag="h3"
              titleWidth={760}
              width="100%"
              wordsBottom={84}
              wordsInset={88}
            />
          </SmartComponentScopedContainer>
        </ComponentViewportProvider>
      </motion.div>
    </VariantScope>
  );
});

export default FramerrAv9HlTU1;

FramerrAv9HlTU1.displayName = "Days frame";

FramerrAv9HlTU1.defaultProps = { height: 859, width: 1200 };
