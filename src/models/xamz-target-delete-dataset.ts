import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDataset = {
  AmazonForecastDeleteDataset: "AmazonForecast.DeleteDataset",
} as const;
export type XAmzTargetDeleteDataset =
  | (typeof XAmzTargetDeleteDataset)[keyof typeof XAmzTargetDeleteDataset]
  | (string & {});

export const xAmzTargetDeleteDatasetSchema: EnumSchema<XAmzTargetDeleteDataset> =
  s.enumOf<XAmzTargetDeleteDataset>(XAmzTargetDeleteDataset);
