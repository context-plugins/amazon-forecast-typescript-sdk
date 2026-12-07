import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The dataset type. */
export const DatasetTypeVariantSuvkqc = {
  TargetTimeSeries: "TARGET_TIME_SERIES",
  RelatedTimeSeries: "RELATED_TIME_SERIES",
  ItemMetadata: "ITEM_METADATA",
} as const;
export type DatasetTypeVariantSuvkqc =
  | (typeof DatasetTypeVariantSuvkqc)[keyof typeof DatasetTypeVariantSuvkqc]
  | (string & {});

export const datasetTypeVariantSuvkqcSchema: EnumSchema<DatasetTypeVariantSuvkqc> =
  s.enumOf<DatasetTypeVariantSuvkqc>(DatasetTypeVariantSuvkqc);
