import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDatasetGroup = {
  AmazonForecastUpdateDatasetGroup: "AmazonForecast.UpdateDatasetGroup",
} as const;
export type XAmzTargetUpdateDatasetGroup =
  | (typeof XAmzTargetUpdateDatasetGroup)[keyof typeof XAmzTargetUpdateDatasetGroup]
  | (string & {});

export const xAmzTargetUpdateDatasetGroupSchema: EnumSchema<XAmzTargetUpdateDatasetGroup> =
  s.enumOf<XAmzTargetUpdateDatasetGroup>(XAmzTargetUpdateDatasetGroup);
