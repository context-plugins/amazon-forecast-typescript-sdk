import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteWhatIfForecastExport = {
  AmazonForecastDeleteWhatIfForecastExport: "AmazonForecast.DeleteWhatIfForecastExport",
} as const;
export type XAmzTargetDeleteWhatIfForecastExport =
  | (typeof XAmzTargetDeleteWhatIfForecastExport)[keyof typeof XAmzTargetDeleteWhatIfForecastExport]
  | (string & {});

export const xAmzTargetDeleteWhatIfForecastExportSchema: EnumSchema<XAmzTargetDeleteWhatIfForecastExport> =
  s.enumOf<XAmzTargetDeleteWhatIfForecastExport>(XAmzTargetDeleteWhatIfForecastExport);
