import type { INodeProperties } from 'n8n-workflow';
import { actionBookingGetTimeslot, resourceBooking } from '../resources.constants';

const showOnlyForBookingGetTimeslot = {
  operation: [actionBookingGetTimeslot],
  resource: [resourceBooking],
};

export const bookingGetTimeslotDescription: INodeProperties[] = [
  {
    displayName: "Timeslot ID",
    name: "timeslotId",
    type: "string",
    displayOptions: { show: showOnlyForBookingGetTimeslot },
    default: "",
    description: "The ID of the timeslot for which to find bookings",
    required: true,
  },
  {
    displayName: 'Include Guest Details (From Waivers)',
    name: 'includeGuests',
    type: "boolean",
    displayOptions: { show: showOnlyForBookingGetTimeslot },
    default: false,
    description: 'Whether to include guest details from waivers',
  },
  {
    displayName: 'Include Add-Ons',
    name: 'includeAddons',
    type: "boolean",
    displayOptions: { show: showOnlyForBookingGetTimeslot },
    default: false,
    description: 'Whether to embed each booking\'s purchased add-ons and charges in an "addons" array. These amounts are already included in the booking total — they are a breakdown for visibility, do not add them on top.',
  },
];
