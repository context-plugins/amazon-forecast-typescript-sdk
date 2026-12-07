import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDatasetImportJob = {
  AmazonForecastDeleteDatasetImportJob: "AmazonForecast.DeleteDatasetImportJob",
} as const;
export type XAmzTargetDeleteDatasetImportJob =
  | (typeof XAmzTargetDeleteDatasetImportJob)[keyof typeof XAmzTargetDeleteDatasetImportJob]
  | (string & {});

export const xAmzTargetDeleteDatasetImportJobSchema: EnumSchema<XAmzTargetDeleteDatasetImportJob> =
  s.enumOf<XAmzTargetDeleteDatasetImportJob>(XAmzTargetDeleteDatasetImportJob);
