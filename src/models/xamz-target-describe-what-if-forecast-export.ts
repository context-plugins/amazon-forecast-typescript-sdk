import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeWhatIfForecastExport = {
  AmazonForecastDescribeWhatIfForecastExport: "AmazonForecast.DescribeWhatIfForecastExport",
} as const;
export type XAmzTargetDescribeWhatIfForecastExport =
  | (typeof XAmzTargetDescribeWhatIfForecastExport)[keyof typeof XAmzTargetDescribeWhatIfForecastExport]
  | (string & {});

export const xAmzTargetDescribeWhatIfForecastExportSchema: EnumSchema<XAmzTargetDescribeWhatIfForecastExport> =
  s.enumOf<XAmzTargetDescribeWhatIfForecastExport>(XAmzTargetDescribeWhatIfForecastExport);
