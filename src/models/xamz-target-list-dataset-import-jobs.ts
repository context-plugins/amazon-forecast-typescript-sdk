import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDatasetImportJobs = {
  AmazonForecastListDatasetImportJobs: "AmazonForecast.ListDatasetImportJobs",
} as const;
export type XAmzTargetListDatasetImportJobs =
  | (typeof XAmzTargetListDatasetImportJobs)[keyof typeof XAmzTargetListDatasetImportJobs]
  | (string & {});

export const xAmzTargetListDatasetImportJobsSchema: EnumSchema<XAmzTargetListDatasetImportJobs> =
  s.enumOf<XAmzTargetListDatasetImportJobs>(XAmzTargetListDatasetImportJobs);
