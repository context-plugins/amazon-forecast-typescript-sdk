import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteExplainability = {
  AmazonForecastDeleteExplainability: "AmazonForecast.DeleteExplainability",
} as const;
export type XAmzTargetDeleteExplainability =
  | (typeof XAmzTargetDeleteExplainability)[keyof typeof XAmzTargetDeleteExplainability]
  | (string & {});

export const xAmzTargetDeleteExplainabilitySchema: EnumSchema<XAmzTargetDeleteExplainability> =
  s.enumOf<XAmzTargetDeleteExplainability>(XAmzTargetDeleteExplainability);
