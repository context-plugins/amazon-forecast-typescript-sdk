import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The domain associated with the dataset. */
export const DomainVariantBntvfv = {
  Retail: "RETAIL",
  Custom: "CUSTOM",
  InventoryPlanning: "INVENTORY_PLANNING",
  Ec2Capacity: "EC2_CAPACITY",
  WorkForce: "WORK_FORCE",
  WebTraffic: "WEB_TRAFFIC",
  Metrics: "METRICS",
} as const;
export type DomainVariantBntvfv =
  | (typeof DomainVariantBntvfv)[keyof typeof DomainVariantBntvfv]
  | (string & {});

export const domainVariantBntvfvSchema: EnumSchema<DomainVariantBntvfv> =
  s.enumOf<DomainVariantBntvfv>(DomainVariantBntvfv);
