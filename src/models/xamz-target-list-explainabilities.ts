import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListExplainabilities = {
  AmazonForecastListExplainabilities: "AmazonForecast.ListExplainabilities",
} as const;
export type XAmzTargetListExplainabilities =
  | (typeof XAmzTargetListExplainabilities)[keyof typeof XAmzTargetListExplainabilities]
  | (string & {});

export const xAmzTargetListExplainabilitiesSchema: EnumSchema<XAmzTargetListExplainabilities> =
  s.enumOf<XAmzTargetListExplainabilities>(XAmzTargetListExplainabilities);
