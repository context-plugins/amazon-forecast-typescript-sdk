import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListWhatIfAnalyses = {
  AmazonForecastListWhatIfAnalyses: "AmazonForecast.ListWhatIfAnalyses",
} as const;
export type XAmzTargetListWhatIfAnalyses =
  | (typeof XAmzTargetListWhatIfAnalyses)[keyof typeof XAmzTargetListWhatIfAnalyses]
  | (string & {});

export const xAmzTargetListWhatIfAnalysesSchema: EnumSchema<XAmzTargetListWhatIfAnalyses> =
  s.enumOf<XAmzTargetListWhatIfAnalyses>(XAmzTargetListWhatIfAnalyses);
