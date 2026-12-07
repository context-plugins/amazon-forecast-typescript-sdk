import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteForecastExportJob = {
  AmazonForecastDeleteForecastExportJob: "AmazonForecast.DeleteForecastExportJob",
} as const;
export type XAmzTargetDeleteForecastExportJob =
  | (typeof XAmzTargetDeleteForecastExportJob)[keyof typeof XAmzTargetDeleteForecastExportJob]
  | (string & {});

export const xAmzTargetDeleteForecastExportJobSchema: EnumSchema<XAmzTargetDeleteForecastExportJob> =
  s.enumOf<XAmzTargetDeleteForecastExportJob>(XAmzTargetDeleteForecastExportJob);
