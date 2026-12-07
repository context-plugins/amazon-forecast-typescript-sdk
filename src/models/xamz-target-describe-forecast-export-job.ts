import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeForecastExportJob = {
  AmazonForecastDescribeForecastExportJob: "AmazonForecast.DescribeForecastExportJob",
} as const;
export type XAmzTargetDescribeForecastExportJob =
  | (typeof XAmzTargetDescribeForecastExportJob)[keyof typeof XAmzTargetDescribeForecastExportJob]
  | (string & {});

export const xAmzTargetDescribeForecastExportJobSchema: EnumSchema<XAmzTargetDescribeForecastExportJob> =
  s.enumOf<XAmzTargetDescribeForecastExportJob>(XAmzTargetDescribeForecastExportJob);
