import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The domain associated with the dataset group. */
export const DomainDescribeDatasetGroupResponse = {
  Retail: "RETAIL",
  Custom: "CUSTOM",
  InventoryPlanning: "INVENTORY_PLANNING",
  Ec2Capacity: "EC2_CAPACITY",
  WorkForce: "WORK_FORCE",
  WebTraffic: "WEB_TRAFFIC",
  Metrics: "METRICS",
} as const;
export type DomainDescribeDatasetGroupResponse =
  | (typeof DomainDescribeDatasetGroupResponse)[keyof typeof DomainDescribeDatasetGroupResponse]
  | (string & {});

export const domainDescribeDatasetGroupResponseSchema: EnumSchema<DomainDescribeDatasetGroupResponse> =
  s.enumOf<DomainDescribeDatasetGroupResponse>(DomainDescribeDatasetGroupResponse);
