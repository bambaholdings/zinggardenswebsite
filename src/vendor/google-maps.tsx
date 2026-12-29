// Published as JavaScript, without types: what it exports is typed `any`.
"use client";

import { addPropertyControls, ControlType, motion } from "@/deframer";
import { containerStyles, useRadius, borderRadiusControl } from "@/vendor/lib/default-utils";

/**
 * GOOGLE MAPS
 *
 *
 */
export default function GoogleMaps({ coordinates, zoom, style, ...props }: any): any {
  const borderRadius = useRadius(props);

  return (
    <motion.div
      style={{
        ...style,
        ...containerStyles,
        overflow: "hidden",
        borderRadius,
      }}
      {...props}
    >
      <iframe
        style={{
          height: "100%",
          width: "100%",
          border: 0,
        }}
        src={`https://maps.google.com/maps?q=${encodeURIComponent(coordinates)}&z=${zoom}&output=embed`}
      />
    </motion.div>
  );
}

addPropertyControls(GoogleMaps, {
  coordinates: {
    type: ControlType.String,
    title: "Location",
    placeholder: "Framer B.V.",
    defaultValue: "Framer B.V.",
    description: "The name of the place or its GPS coordinates.",
  },
  zoom: {
    type: ControlType.Number,
    step: 1,
    min: 0,
    max: 25,
    title: "Zoom",
    defaultValue: 15,
  },
  ...borderRadiusControl,
});
