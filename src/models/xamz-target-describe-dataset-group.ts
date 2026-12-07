import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDatasetGroup = {
  AmazonForecastDescribeDatasetGroup: "AmazonForecast.DescribeDatasetGroup",
} as const;
export type XAmzTargetDescribeDatasetGroup =
  | (typeof XAmzTargetDescribeDatasetGroup)[keyof typeof XAmzTargetDescribeDatasetGroup]
  | (string & {});

export const xAmzTargetDescribeDatasetGroupSchema: EnumSchema<XAmzTargetDescribeDatasetGroup> =
  s.enumOf<XAmzTargetDescribeDatasetGroup>(XAmzTargetDescribeDatasetGroup);
