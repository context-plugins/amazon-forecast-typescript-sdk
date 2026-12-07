import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDataset = {
  AmazonForecastDescribeDataset: "AmazonForecast.DescribeDataset",
} as const;
export type XAmzTargetDescribeDataset =
  | (typeof XAmzTargetDescribeDataset)[keyof typeof XAmzTargetDescribeDataset]
  | (string & {});

export const xAmzTargetDescribeDatasetSchema: EnumSchema<XAmzTargetDescribeDataset> =
  s.enumOf<XAmzTargetDescribeDataset>(XAmzTargetDescribeDataset);
