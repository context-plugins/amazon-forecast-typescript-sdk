import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteWhatIfForecast = {
  AmazonForecastDeleteWhatIfForecast: "AmazonForecast.DeleteWhatIfForecast",
} as const;
export type XAmzTargetDeleteWhatIfForecast =
  | (typeof XAmzTargetDeleteWhatIfForecast)[keyof typeof XAmzTargetDeleteWhatIfForecast]
  | (string & {});

export const xAmzTargetDeleteWhatIfForecastSchema: EnumSchema<XAmzTargetDeleteWhatIfForecast> =
  s.enumOf<XAmzTargetDeleteWhatIfForecast>(XAmzTargetDeleteWhatIfForecast);
