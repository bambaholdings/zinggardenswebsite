"use client";

import type { CSSProperties, HTMLAttributes } from "react";

export interface ErrorPlaceholderProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  error: unknown;
  file?: string;
}

const placeholderStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  lineHeight: "1.4em",
  overflow: "hidden",
  minHeight: 0,
  width: "100%",
  height: "100%",
  border: "1px solid rgba(149, 149, 149, 0.15)",
  borderRadius: 6,
  fontSize: 12,
  backgroundColor: "rgba(149, 149, 149, 0.1)",
  color: "#a5a5a5",
};

const textStyle: CSSProperties = {
  overflow: "hidden",
  whiteSpace: "nowrap",
  textOverflow: "ellipsis",
  maxWidth: "100%",
  flexShrink: 0,
  padding: "0 10px",
};

/** A visible fallback for a component that could not load on the published site. */
export function ErrorPlaceholder({
  error,
  file,
  style,
  role = "alert",
  "aria-atomic": atomic = true,
  ...attributes
}: ErrorPlaceholderProps) {
  const title = file ? `Error in ${file.startsWith("./") ? file.slice(2) : file}` : "Error";
  const message = error instanceof Error ? error.message : String(error);
  return (
    <div {...attributes} role={role} aria-atomic={atomic} style={{ ...placeholderStyle, ...style }}>
      <div className="text" style={{ ...textStyle, fontWeight: 500 }}>
        {title}
      </div>
      {message && (
        <div className="text" style={{ ...textStyle, whiteSpace: "pre-wrap", maxHeight: "50%" }}>
          {message}
        </div>
      )}
    </div>
  );
}
