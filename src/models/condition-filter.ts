import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The condition to apply. To include the objects that match the statement, specify IS. To exclude
 * matching objects, specify IS_NOT.
 */
export const ConditionFilter = {
  Is: "IS",
  IsNot: "IS_NOT",
} as const;
export type ConditionFilter = (typeof ConditionFilter)[keyof typeof ConditionFilter] | (string & {});

export const conditionFilterSchema: EnumSchema<ConditionFilter> = s.enumOf<ConditionFilter>(ConditionFilter);
