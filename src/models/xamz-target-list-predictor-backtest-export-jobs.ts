import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPredictorBacktestExportJobs = {
  AmazonForecastListPredictorBacktestExportJobs: "AmazonForecast.ListPredictorBacktestExportJobs",
} as const;
export type XAmzTargetListPredictorBacktestExportJobs =
  | (typeof XAmzTargetListPredictorBacktestExportJobs)[keyof typeof XAmzTargetListPredictorBacktestExportJobs]
  | (string & {});

export const xAmzTargetListPredictorBacktestExportJobsSchema: EnumSchema<XAmzTargetListPredictorBacktestExportJobs> =
  s.enumOf<XAmzTargetListPredictorBacktestExportJobs>(XAmzTargetListPredictorBacktestExportJobs);
