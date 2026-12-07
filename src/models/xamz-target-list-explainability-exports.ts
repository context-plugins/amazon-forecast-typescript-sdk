import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListExplainabilityExports = {
  AmazonForecastListExplainabilityExports: "AmazonForecast.ListExplainabilityExports",
} as const;
export type XAmzTargetListExplainabilityExports =
  | (typeof XAmzTargetListExplainabilityExports)[keyof typeof XAmzTargetListExplainabilityExports]
  | (string & {});

export const xAmzTargetListExplainabilityExportsSchema: EnumSchema<XAmzTargetListExplainabilityExports> =
  s.enumOf<XAmzTargetListExplainabilityExports>(XAmzTargetListExplainabilityExports);
