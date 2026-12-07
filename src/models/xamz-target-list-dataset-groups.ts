import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDatasetGroups = {
  AmazonForecastListDatasetGroups: "AmazonForecast.ListDatasetGroups",
} as const;
export type XAmzTargetListDatasetGroups =
  | (typeof XAmzTargetListDatasetGroups)[keyof typeof XAmzTargetListDatasetGroups]
  | (string & {});

export const xAmzTargetListDatasetGroupsSchema: EnumSchema<XAmzTargetListDatasetGroups> =
  s.enumOf<XAmzTargetListDatasetGroups>(XAmzTargetListDatasetGroups);
