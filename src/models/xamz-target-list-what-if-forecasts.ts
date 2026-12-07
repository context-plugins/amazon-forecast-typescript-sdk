import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListWhatIfForecasts = {
  AmazonForecastListWhatIfForecasts: "AmazonForecast.ListWhatIfForecasts",
} as const;
export type XAmzTargetListWhatIfForecasts =
  | (typeof XAmzTargetListWhatIfForecasts)[keyof typeof XAmzTargetListWhatIfForecasts]
  | (string & {});

export const xAmzTargetListWhatIfForecastsSchema: EnumSchema<XAmzTargetListWhatIfForecasts> =
  s.enumOf<XAmzTargetListWhatIfForecasts>(XAmzTargetListWhatIfForecasts);
