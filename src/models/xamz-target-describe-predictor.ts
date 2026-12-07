import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePredictor = {
  AmazonForecastDescribePredictor: "AmazonForecast.DescribePredictor",
} as const;
export type XAmzTargetDescribePredictor =
  | (typeof XAmzTargetDescribePredictor)[keyof typeof XAmzTargetDescribePredictor]
  | (string & {});

export const xAmzTargetDescribePredictorSchema: EnumSchema<XAmzTargetDescribePredictor> =
  s.enumOf<XAmzTargetDescribePredictor>(XAmzTargetDescribePredictor);
