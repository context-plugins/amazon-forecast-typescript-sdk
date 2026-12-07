import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePredictorBacktestExportJob = {
  AmazonForecastDescribePredictorBacktestExportJob: "AmazonForecast.DescribePredictorBacktestExportJob",
} as const;
export type XAmzTargetDescribePredictorBacktestExportJob =
  | (typeof XAmzTargetDescribePredictorBacktestExportJob)[keyof typeof XAmzTargetDescribePredictorBacktestExportJob]
  | (string & {});

export const xAmzTargetDescribePredictorBacktestExportJobSchema: EnumSchema<XAmzTargetDescribePredictorBacktestExportJob> =
  s.enumOf<XAmzTargetDescribePredictorBacktestExportJob>(XAmzTargetDescribePredictorBacktestExportJob);
