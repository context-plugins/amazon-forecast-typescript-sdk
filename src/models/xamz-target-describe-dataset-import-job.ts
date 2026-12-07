import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDatasetImportJob = {
  AmazonForecastDescribeDatasetImportJob: "AmazonForecast.DescribeDatasetImportJob",
} as const;
export type XAmzTargetDescribeDatasetImportJob =
  | (typeof XAmzTargetDescribeDatasetImportJob)[keyof typeof XAmzTargetDescribeDatasetImportJob]
  | (string & {});

export const xAmzTargetDescribeDatasetImportJobSchema: EnumSchema<XAmzTargetDescribeDatasetImportJob> =
  s.enumOf<XAmzTargetDescribeDatasetImportJob>(XAmzTargetDescribeDatasetImportJob);
