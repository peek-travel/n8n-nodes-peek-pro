import type { INodeProperties } from 'n8n-workflow';
import { actionAddonSaleGetRange, resourceAddonSale } from '../resources.constants';

const showOnlyForAddonSaleGetRange = {
  operation: [actionAddonSaleGetRange],
  resource: [resourceAddonSale],
};

export const addonSaleGetRangeDescription: INodeProperties[] = [
  {
    displayName: "From",
    name: "startTime",
    type: "dateTime",
    displayOptions: { show: showOnlyForAddonSaleGetRange },
    default: "",
    description: "Inclusive lower bound of the purchase-date range. Must be before To, and the span To − From must be 28 days or less.",
    required: true,
  },
  {
    displayName: "To",
    name: "endTime",
    type: "dateTime",
    displayOptions: { show: showOnlyForAddonSaleGetRange },
    default: "",
    description: "Inclusive upper bound of the purchase-date range. The span To − From must be 28 days or less.",
    required: true,
  },
  {
    displayName: 'Suppress Guest PII',
    name: 'noSensitiveCustomerData',
    type: "boolean",
    displayOptions: { show: showOnlyForAddonSaleGetRange },
    default: false,
    description: 'Whether to suppress primary-guest PII (name, email, phone come back empty or null). Leave off to return full customer data.',
  },
];
