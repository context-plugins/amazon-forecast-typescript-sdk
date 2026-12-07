import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListForecasts = {
  AmazonForecastListForecasts: "AmazonForecast.ListForecasts",
} as const;
export type XAmzTargetListForecasts =
  | (typeof XAmzTargetListForecasts)[keyof typeof XAmzTargetListForecasts]
  | (string & {});

export const xAmzTargetListForecastsSchema: EnumSchema<XAmzTargetListForecasts> =
  s.enumOf<XAmzTargetListForecasts>(XAmzTargetListForecasts);
