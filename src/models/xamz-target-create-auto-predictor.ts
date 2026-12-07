import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateAutoPredictor = {
  AmazonForecastCreateAutoPredictor: "AmazonForecast.CreateAutoPredictor",
} as const;
export type XAmzTargetCreateAutoPredictor =
  | (typeof XAmzTargetCreateAutoPredictor)[keyof typeof XAmzTargetCreateAutoPredictor]
  | (string & {});

export const xAmzTargetCreateAutoPredictorSchema: EnumSchema<XAmzTargetCreateAutoPredictor> =
  s.enumOf<XAmzTargetCreateAutoPredictor>(XAmzTargetCreateAutoPredictor);
