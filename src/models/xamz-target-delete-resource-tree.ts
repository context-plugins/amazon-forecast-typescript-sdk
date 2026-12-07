import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteResourceTree = {
  AmazonForecastDeleteResourceTree: "AmazonForecast.DeleteResourceTree",
} as const;
export type XAmzTargetDeleteResourceTree =
  | (typeof XAmzTargetDeleteResourceTree)[keyof typeof XAmzTargetDeleteResourceTree]
  | (string & {});

export const xAmzTargetDeleteResourceTreeSchema: EnumSchema<XAmzTargetDeleteResourceTree> =
  s.enumOf<XAmzTargetDeleteResourceTree>(XAmzTargetDeleteResourceTree);
