// Published as JavaScript, without types: what it exports is typed `any`.
"use client";

import {
  defaultEvents,
  localeOptions,
  fontControls,
  fontSizeOptions,
  emptyStateStyle,
  containerStyles,
  fontStack,
} from "@/vendor/lib/constants";
import { useOnEnter, useOnExit } from "@/vendor/lib/use-on-navigation-target-change";
import { useConstant } from "@/vendor/lib/use-constant";
import { colorTokentoValue, colorFromToken } from "@/vendor/lib/color-from-token";
import { isMotionValue } from "@/vendor/lib/is-motion-value";
import { useUniqueClassName, randomID } from "@/vendor/lib/use-unique-class-name";
import { getVariantControls } from "@/vendor/lib/variant-utils";
import { useIsBrowserSafari } from "@/vendor/lib/is-browser";
import { useMultiOnChange, useOnChange } from "@/vendor/lib/use-on-change";
import { mstoMinAndSec, secondsToMinutes } from "@/vendor/lib/time";
import { useAutoMotionValue } from "@/vendor/lib/use-auto-motion-value";
import { useFontControls } from "@/vendor/lib/use-font-controls";
import { useRenderTarget, useIsInPreview, useIsOnCanvas } from "@/vendor/lib/use-render-target";
import { useControlledState } from "@/vendor/lib/use-controlled-state";
import { usePadding, useRadius, paddingControl, borderRadiusControl } from "@/vendor/lib/prop-utils";
import { detectAutoSizingAxis } from "@/vendor/lib/detect-auto-sizing-axis";

export {
  useOnEnter,
  useOnExit,
  defaultEvents,
  isMotionValue,
  colorFromToken,
  colorTokentoValue,
  localeOptions,
  fontControls,
  fontSizeOptions,
  emptyStateStyle,
  containerStyles,
  fontStack,
  useUniqueClassName,
  getVariantControls,
  useIsBrowserSafari,
  randomID,
  useConstant,
  useMultiOnChange,
  useOnChange,
  usePadding,
  useRadius,
  paddingControl,
  borderRadiusControl,
  mstoMinAndSec,
  useFontControls,
  secondsToMinutes,
  useAutoMotionValue,
  useRenderTarget,
  useIsInPreview,
  useControlledState,
  detectAutoSizingAxis,
  useIsOnCanvas,
};
export const __metadata__: any = {
  exports: {
    useConstant: { type: "variable", annotations: { contractVersion: "1" } },
    isMotionValue: { type: "variable", annotations: { contractVersion: "1" } },
    fontControls: { type: "variable", annotations: { contractVersion: "1" } },
    defaultEvents: { type: "variable", annotations: { contractVersion: "1" } },
    useUniqueClassName: { type: "variable", annotations: { contractVersion: "1" } },
    useMultiOnChange: { type: "variable", annotations: { contractVersion: "1" } },
    useOnChange: { type: "variable", annotations: { contractVersion: "1" } },
    useIsOnCanvas: { type: "variable", annotations: { contractVersion: "1" } },
    useOnExit: { type: "variable", annotations: { contractVersion: "1" } },
    fontSizeOptions: { type: "variable", annotations: { contractVersion: "1" } },
    colorTokentoValue: { type: "variable", annotations: { contractVersion: "1" } },
    useRadius: { type: "variable", annotations: { contractVersion: "1" } },
    getVariantControls: { type: "variable", annotations: { contractVersion: "1" } },
    colorFromToken: { type: "variable", annotations: { contractVersion: "1" } },
    containerStyles: { type: "variable", annotations: { contractVersion: "1" } },
    usePadding: { type: "variable", annotations: { contractVersion: "1" } },
    fontStack: { type: "variable", annotations: { contractVersion: "1" } },
    useControlledState: { type: "variable", annotations: { contractVersion: "1" } },
    useFontControls: { type: "variable", annotations: { contractVersion: "1" } },
    useAutoMotionValue: { type: "variable", annotations: { contractVersion: "1" } },
    emptyStateStyle: { type: "variable", annotations: { contractVersion: "1" } },
    useIsInPreview: { type: "variable", annotations: { contractVersion: "1" } },
    useIsBrowserSafari: { type: "variable", annotations: { contractVersion: "1" } },
    detectAutoSizingAxis: { type: "variable", annotations: { contractVersion: "1" } },
    borderRadiusControl: { type: "variable", annotations: { contractVersion: "1" } },
    mstoMinAndSec: { type: "variable", annotations: { contractVersion: "1" } },
    randomID: { type: "variable", annotations: { contractVersion: "1" } },
    localeOptions: { type: "variable", annotations: { contractVersion: "1" } },
    useOnEnter: { type: "variable", annotations: { contractVersion: "1" } },
    secondsToMinutes: { type: "variable", annotations: { contractVersion: "1" } },
    useRenderTarget: { type: "variable", annotations: { contractVersion: "1" } },
    paddingControl: { type: "variable", annotations: { contractVersion: "1" } },
  },
};
