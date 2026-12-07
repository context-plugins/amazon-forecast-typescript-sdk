import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The import mode of the dataset import job, FULL or INCREMENTAL. */
export const ImportModeVariantOkonbc = {
  Full: "FULL",
  Incremental: "INCREMENTAL",
} as const;
export type ImportModeVariantOkonbc =
  | (typeof ImportModeVariantOkonbc)[keyof typeof ImportModeVariantOkonbc]
  | (string & {});

export const importModeVariantOkonbcSchema: EnumSchema<ImportModeVariantOkonbc> =
  s.enumOf<ImportModeVariantOkonbc>(ImportModeVariantOkonbc);
