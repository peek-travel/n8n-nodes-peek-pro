import type { INodeProperties } from 'n8n-workflow';
import { actionBookingGetOne, resourceBooking } from '../resources.constants';

const showOnlyForBookingGet = {
  operation: [actionBookingGetOne],
  resource: [resourceBooking],
};

export const bookingGetDescription: INodeProperties[] = [
  {
    displayName: "Booking ID",
    name: "bookingId",
    type: "string",
    displayOptions: { show: showOnlyForBookingGet },
    default: "",
    description: "The ID of the booking to retrieve",
    required: true,
  },
  {
    displayName: 'Include Guest Details (From Waivers)',
    name: 'includeGuests',
    type: "boolean",
    displayOptions: { show: showOnlyForBookingGet },
    default: false,
    description: 'Whether to include guest details from waivers',
  },
  {
    displayName: 'Include Add-Ons',
    name: 'includeAddons',
    type: "boolean",
    displayOptions: { show: showOnlyForBookingGet },
    default: false,
    description: 'Whether to embed each booking\'s purchased add-ons and charges in an "addons" array. These amounts are already included in the booking total — they are a breakdown for visibility, do not add them on top.',
  },
];
