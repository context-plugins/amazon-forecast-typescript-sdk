import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteWhatIfAnalysis = {
  AmazonForecastDeleteWhatIfAnalysis: "AmazonForecast.DeleteWhatIfAnalysis",
} as const;
export type XAmzTargetDeleteWhatIfAnalysis =
  | (typeof XAmzTargetDeleteWhatIfAnalysis)[keyof typeof XAmzTargetDeleteWhatIfAnalysis]
  | (string & {});

export const xAmzTargetDeleteWhatIfAnalysisSchema: EnumSchema<XAmzTargetDeleteWhatIfAnalysis> =
  s.enumOf<XAmzTargetDeleteWhatIfAnalysis>(XAmzTargetDeleteWhatIfAnalysis);
