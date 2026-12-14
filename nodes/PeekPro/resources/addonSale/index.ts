import type { INodeProperties } from 'n8n-workflow';
import { actionAddonSaleGetRange, resourceAddonSale } from '../resources.constants';
import { addonSaleGetRangeDescription } from './getRange';

const showOnlyForAddonSales = {
  resource: [resourceAddonSale],
};

export const addonSaleDescription: INodeProperties[] = [
  {
    displayName: "Operation",
    name: "operation",
    type: "options",
    noDataExpression: true,
    displayOptions: {
      show: showOnlyForAddonSales,
    },
    options: [
      {
        name: "List by Time Range",
        value: actionAddonSaleGetRange,
        action: 'List standalone and add on sales by time range',
        description: "List standalone retail/POS sales, booking add-on item sales, and charges (Peek SoldItem, SI-…) by purchase date. These are not bookings and never appear in the Booking operations.",
        routing: {
          request: {
            method: "GET",
            url: "/addon-sales",
            qs: {
              start: '={{$parameter["startTime"]}}',
              end: '={{$parameter["endTime"]}}',
              noSensitiveCustomerData: '={{$parameter["noSensitiveCustomerData"]}}',
            },
          },
        },
      },
    ],
    default: actionAddonSaleGetRange,
  },
  ...addonSaleGetRangeDescription,
];
