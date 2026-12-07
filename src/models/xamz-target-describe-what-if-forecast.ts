import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeWhatIfForecast = {
  AmazonForecastDescribeWhatIfForecast: "AmazonForecast.DescribeWhatIfForecast",
} as const;
export type XAmzTargetDescribeWhatIfForecast =
  | (typeof XAmzTargetDescribeWhatIfForecast)[keyof typeof XAmzTargetDescribeWhatIfForecast]
  | (string & {});

export const xAmzTargetDescribeWhatIfForecastSchema: EnumSchema<XAmzTargetDescribeWhatIfForecast> =
  s.enumOf<XAmzTargetDescribeWhatIfForecast>(XAmzTargetDescribeWhatIfForecast);
