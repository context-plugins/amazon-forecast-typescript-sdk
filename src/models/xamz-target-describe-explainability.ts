import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeExplainability = {
  AmazonForecastDescribeExplainability: "AmazonForecast.DescribeExplainability",
} as const;
export type XAmzTargetDescribeExplainability =
  | (typeof XAmzTargetDescribeExplainability)[keyof typeof XAmzTargetDescribeExplainability]
  | (string & {});

export const xAmzTargetDescribeExplainabilitySchema: EnumSchema<XAmzTargetDescribeExplainability> =
  s.enumOf<XAmzTargetDescribeExplainability>(XAmzTargetDescribeExplainability);
