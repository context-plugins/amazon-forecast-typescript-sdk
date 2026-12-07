import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListForecastExportJobs = {
  AmazonForecastListForecastExportJobs: "AmazonForecast.ListForecastExportJobs",
} as const;
export type XAmzTargetListForecastExportJobs =
  | (typeof XAmzTargetListForecastExportJobs)[keyof typeof XAmzTargetListForecastExportJobs]
  | (string & {});

export const xAmzTargetListForecastExportJobsSchema: EnumSchema<XAmzTargetListForecastExportJobs> =
  s.enumOf<XAmzTargetListForecastExportJobs>(XAmzTargetListForecastExportJobs);
