import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeExplainabilityExport = {
  AmazonForecastDescribeExplainabilityExport: "AmazonForecast.DescribeExplainabilityExport",
} as const;
export type XAmzTargetDescribeExplainabilityExport =
  | (typeof XAmzTargetDescribeExplainabilityExport)[keyof typeof XAmzTargetDescribeExplainabilityExport]
  | (string & {});

export const xAmzTargetDescribeExplainabilityExportSchema: EnumSchema<XAmzTargetDescribeExplainabilityExport> =
  s.enumOf<XAmzTargetDescribeExplainabilityExport>(XAmzTargetDescribeExplainabilityExport);
