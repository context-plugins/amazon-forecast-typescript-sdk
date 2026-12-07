import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListWhatIfForecastExports = {
  AmazonForecastListWhatIfForecastExports: "AmazonForecast.ListWhatIfForecastExports",
} as const;
export type XAmzTargetListWhatIfForecastExports =
  | (typeof XAmzTargetListWhatIfForecastExports)[keyof typeof XAmzTargetListWhatIfForecastExports]
  | (string & {});

export const xAmzTargetListWhatIfForecastExportsSchema: EnumSchema<XAmzTargetListWhatIfForecastExports> =
  s.enumOf<XAmzTargetListWhatIfForecastExports>(XAmzTargetListWhatIfForecastExports);
