import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDatasetGroup = {
  AmazonForecastDeleteDatasetGroup: "AmazonForecast.DeleteDatasetGroup",
} as const;
export type XAmzTargetDeleteDatasetGroup =
  | (typeof XAmzTargetDeleteDatasetGroup)[keyof typeof XAmzTargetDeleteDatasetGroup]
  | (string & {});

export const xAmzTargetDeleteDatasetGroupSchema: EnumSchema<XAmzTargetDeleteDatasetGroup> =
  s.enumOf<XAmzTargetDeleteDatasetGroup>(XAmzTargetDeleteDatasetGroup);
