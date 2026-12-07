import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDatasets = {
  AmazonForecastListDatasets: "AmazonForecast.ListDatasets",
} as const;
export type XAmzTargetListDatasets =
  | (typeof XAmzTargetListDatasets)[keyof typeof XAmzTargetListDatasets]
  | (string & {});

export const xAmzTargetListDatasetsSchema: EnumSchema<XAmzTargetListDatasets> =
  s.enumOf<XAmzTargetListDatasets>(XAmzTargetListDatasets);
