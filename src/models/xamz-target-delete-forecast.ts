import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteForecast = {
  AmazonForecastDeleteForecast: "AmazonForecast.DeleteForecast",
} as const;
export type XAmzTargetDeleteForecast =
  | (typeof XAmzTargetDeleteForecast)[keyof typeof XAmzTargetDeleteForecast]
  | (string & {});

export const xAmzTargetDeleteForecastSchema: EnumSchema<XAmzTargetDeleteForecast> =
  s.enumOf<XAmzTargetDeleteForecast>(XAmzTargetDeleteForecast);
