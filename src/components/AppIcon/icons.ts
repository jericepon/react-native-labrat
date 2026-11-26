import type { NumberProp, PathProps } from "react-native-svg";

// Allows either a single path string or an array of path strings
export type IconPathData = string | readonly string[];

export interface IconItem {
  readonly name: string;
  readonly d: IconPathData;
  readonly stroke?: string;
  readonly fill?: string;
  readonly strokeWidth?: NumberProp;
  readonly strokeLinecap?: PathProps["strokeLinecap"];
  readonly strokeLinejoin?: PathProps["strokeLinejoin"];
  readonly viewBox?: string;
  readonly size?: number;
}

export const FALLBACK_ICON_NAME = "fallback" as const;

export const icons = [
  {
    name: "home",
    d: "M10.0693 2.81985L3.13929 8.36985C2.35929 8.98985 1.85929 10.2998 2.02929 11.2798L3.35929 19.2398C3.59929 20.6598 4.95929 21.8098 6.39929 21.8098H17.5993C19.0293 21.8098 20.3993 20.6498 20.6393 19.2398L21.9693 11.2798C22.1293 10.2998 21.6293 8.98985 20.8593 8.36985L13.9293 2.82985C12.8593 1.96985 11.1293 1.96985 10.0693 2.81985Z",
    stroke: "currentColor",
    fill: "none",
    strokeWidth: 2,
  },
  {
    name: "about",
    d: ["M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z", "M12 8V13", "M11.9945 16H12.0035"],
    stroke: "currentColor",
    fill: "none",
    strokeWidth: 2,
  },
  {
    name: "profile",
    d: [
      "M12.12 12.78C12.05 12.77 11.96 12.77 11.88 12.78C10.12 12.72 8.71997 11.28 8.71997 9.50998C8.71997 7.69998 10.18 6.22998 12 6.22998C13.81 6.22998 15.28 7.69998 15.28 9.50998C15.27 11.28 13.88 12.72 12.12 12.78Z",
      "M18.74 19.3801C16.96 21.0101 14.6 22.0001 12 22.0001C9.40001 22.0001 7.04001 21.0101 5.26001 19.3801C5.36001 18.4401 5.96001 17.5201 7.03001 16.8001C9.77001 14.9801 14.25 14.9801 16.97 16.8001C18.04 17.5201 18.64 18.4401 18.74 19.3801Z",
      "M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
    ],
    stroke: "currentColor",
    fill: "none",
    strokeWidth: 2,
  },
  {
    name: "posts",
    d: [
      "M17 22H7C4 22 2 20.5 2 17V12C2 8.5 4 7 7 7H17C20 7 22 8.5 22 12V17C22 20.5 20 22 17 22Z",
      "M6 4.5H18",
      "M9 2H15",
      "M8.89001 19.1099C9.64664 19.1099 10.26 18.4965 10.26 17.7399C10.26 16.9832 9.64664 16.3699 8.89001 16.3699C8.13338 16.3699 7.52002 16.9832 7.52002 17.7399C7.52002 18.4965 8.13338 19.1099 8.89001 19.1099Z",
      "M15.28 16.83V11.4799C15.28 10.3399 14.57 10.18 13.84 10.38L11.1 11.13C10.6 11.27 10.26 11.6599 10.26 12.2299V13.18V13.82V17.74",
      "M13.91 18.2C14.6667 18.2 15.2801 17.5866 15.2801 16.83C15.2801 16.0733 14.6667 15.46 13.91 15.46C13.1534 15.46 12.54 16.0733 12.54 16.83C12.54 17.5866 13.1534 18.2 13.91 18.2Z",
      "M10.26 13.83L15.28 12.46"
    ],
    stroke: "currentColor",
    fill: "none",
    strokeWidth: 2,
  },
  // Multi-path example (array of `d` strings)
  {
    name: "layers",
    d: [
      "M12 2L2 7l10 5 10-5-10-5z",
      "M2 17l10 5 10-5",
      "M2 12l10 5 10-5",
    ],
    stroke: "white",
    fill: "none",
    strokeWidth: 2,
  },
  // Dedicated fallback icon
  {
    name: FALLBACK_ICON_NAME,
    d: "M12 9v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    stroke: "white",
    fill: "none",
    strokeWidth: 2,
  },
] as const satisfies readonly IconItem[];

// Exported icon item type for consumers & component props
export type RegisteredIconItem = (typeof icons)[number];
export type IconName = RegisteredIconItem["name"];