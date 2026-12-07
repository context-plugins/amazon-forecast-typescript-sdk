import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeWhatIfAnalysis = {
  AmazonForecastDescribeWhatIfAnalysis: "AmazonForecast.DescribeWhatIfAnalysis",
} as const;
export type XAmzTargetDescribeWhatIfAnalysis =
  | (typeof XAmzTargetDescribeWhatIfAnalysis)[keyof typeof XAmzTargetDescribeWhatIfAnalysis]
  | (string & {});

export const xAmzTargetDescribeWhatIfAnalysisSchema: EnumSchema<XAmzTargetDescribeWhatIfAnalysis> =
  s.enumOf<XAmzTargetDescribeWhatIfAnalysis>(XAmzTargetDescribeWhatIfAnalysis);
