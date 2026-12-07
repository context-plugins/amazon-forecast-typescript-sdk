import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteExplainabilityExport = {
  AmazonForecastDeleteExplainabilityExport: "AmazonForecast.DeleteExplainabilityExport",
} as const;
export type XAmzTargetDeleteExplainabilityExport =
  | (typeof XAmzTargetDeleteExplainabilityExport)[keyof typeof XAmzTargetDeleteExplainabilityExport]
  | (string & {});

export const xAmzTargetDeleteExplainabilityExportSchema: EnumSchema<XAmzTargetDeleteExplainabilityExport> =
  s.enumOf<XAmzTargetDeleteExplainabilityExport>(XAmzTargetDeleteExplainabilityExport);
