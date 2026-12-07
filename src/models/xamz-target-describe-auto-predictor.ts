import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAutoPredictor = {
  AmazonForecastDescribeAutoPredictor: "AmazonForecast.DescribeAutoPredictor",
} as const;
export type XAmzTargetDescribeAutoPredictor =
  | (typeof XAmzTargetDescribeAutoPredictor)[keyof typeof XAmzTargetDescribeAutoPredictor]
  | (string & {});

export const xAmzTargetDescribeAutoPredictorSchema: EnumSchema<XAmzTargetDescribeAutoPredictor> =
  s.enumOf<XAmzTargetDescribeAutoPredictor>(XAmzTargetDescribeAutoPredictor);
