import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionFilterSchema, type ConditionFilter } from "./condition-filter.js";

export type FilterAmazonForecastServiceWhatIfForecastApi = {
  /** The name of the parameter to filter on. */
  key: string;
  /** The value to match. */
  value: string;
  /**
   * The condition to apply. To include the objects that match the statement, specify IS. To exclude
   * matching objects, specify IS_NOT.
   */
  condition: ConditionFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterAmazonForecastServiceWhatIfForecastApiSchema: Schema<FilterAmazonForecastServiceWhatIfForecastApi> =
  s.object<FilterAmazonForecastServiceWhatIfForecastApi>(
    {
      key: s.string(),
      value: s.string(),
      condition: conditionFilterSchema,
      _keysMap: {
        key: "Key",
        value: "Value",
        condition: "Condition",
      },
    },
    { additionalProperties: s.json() },
  );
