// Published as JavaScript, without types: what it exports is typed `any`.
"use client";

export function mstoMinAndSec(millis?): any {
  const minutes = Math.floor(millis / 60000);
  const seconds = parseInt(((millis % 60000) / 1000).toFixed(0));
  return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
}
export function secondsToMinutes(seconds?): any {
  const minutes = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return minutes + ":" + (s < 10 ? "0" : "") + s;
}
