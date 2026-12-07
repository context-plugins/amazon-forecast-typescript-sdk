import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeletePredictorBacktestExportJob = {
  AmazonForecastDeletePredictorBacktestExportJob: "AmazonForecast.DeletePredictorBacktestExportJob",
} as const;
export type XAmzTargetDeletePredictorBacktestExportJob =
  | (typeof XAmzTargetDeletePredictorBacktestExportJob)[keyof typeof XAmzTargetDeletePredictorBacktestExportJob]
  | (string & {});

export const xAmzTargetDeletePredictorBacktestExportJobSchema: EnumSchema<XAmzTargetDeletePredictorBacktestExportJob> =
  s.enumOf<XAmzTargetDeletePredictorBacktestExportJob>(XAmzTargetDeletePredictorBacktestExportJob);
