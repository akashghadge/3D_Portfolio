import { lazy } from "react";

// three.js and the 3D models load in their own chunk, only when a canvas
// scrolls near the screen (see atoms/InView), so text shows up first.
export const EarthCanvas = lazy(() => import("./Earth"));
export const StarsCanvas = lazy(() => import("./Stars"));
