import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeForecast = {
  AmazonForecastDescribeForecast: "AmazonForecast.DescribeForecast",
} as const;
export type XAmzTargetDescribeForecast =
  | (typeof XAmzTargetDescribeForecast)[keyof typeof XAmzTargetDescribeForecast]
  | (string & {});

export const xAmzTargetDescribeForecastSchema: EnumSchema<XAmzTargetDescribeForecast> =
  s.enumOf<XAmzTargetDescribeForecast>(XAmzTargetDescribeForecast);
