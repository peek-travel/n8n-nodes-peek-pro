# Peek Pro n8n Community Node — Overview

## Peek Pro (Action Node)

### Account

| Action | Description | Parameters |
|--------|-------------|------------|
| Get Current | Retrieve the current account | _(none)_ |

---

### Booking

| Action | Description | Parameters |
|--------|-------------|------------|
| Get All for Time Range | Retrieve bookings within a date range | `searchBy` (required): `purchaseDate` \| `activityDate`<br>`startTime` (required): dateTime<br>`endTime` (required): dateTime<br>`productId` (optional): string<br>`email` (optional): string<br>`searchString` (optional): string<br>`includeGuests` (optional): boolean<br>`includeAddons` (optional): boolean — embed each booking's add-ons/charges in an `addons` array (amounts already in the booking total; breakdown only) |
| Get All for Timeslot | Retrieve all bookings for a specific timeslot | `timeslotId` (required): string<br>`includeGuests` (optional): boolean<br>`includeAddons` (optional): boolean — embed each booking's add-ons/charges in an `addons` array (amounts already in the booking total; breakdown only) |
| Get One | Retrieve a single booking by ID | `bookingId` (required): string<br>`includeGuests` (optional): boolean<br>`includeAddons` (optional): boolean — embed the booking's add-ons/charges in an `addons` array (amounts already in the booking total; breakdown only) |
| Add Note | Append or overwrite notes on a booking | `bookingId` (required): string<br>`note` (required): string<br>`appendOrOverwrite` (required): `append` \| `overwrite` (default: `append`) |
| Update Checkin Status | Check a booking in or out | `bookingId` (required): string<br>`checkedIn` (required): boolean (default: `true`) |
| Cancel Booking | Cancel a booking | `bookingId` (required): string |
| Get Payments On File | Get payment sources and associated payments for a booking | `bookingId` (required): string |
| Get Invoice Link | Get the invoice link for a booking | `bookingId` (required): string |
| Refund Payment | Refund a payment on a booking | `bookingId` (required): string<br>`paymentId` (required): string — must start with `"pmt_"`<br>`amount` (required): string — e.g. `"1.00"`<br>`currency` (required): string — 3-letter code, e.g. `"USD"` (default: `"USD"`)<br>`idempotencyKey` (required): string — unique key to prevent duplicate refunds<br>`liveMode` (required): boolean (default: `false`) — `false` = dry run, `true` = real refund |
| Make Payment | Charge a saved payment source for a booking | `bookingId` (required): string<br>`paymentSourceId` (required): string — must start with `"ps_"`<br>`amount` (required): string — e.g. `"50.00"`<br>`currency` (required): string — 3-letter code, e.g. `"USD"` (default: `"USD"`)<br>`idempotencyKey` (required): string — unique key to prevent duplicate charges<br>`liveMode` (required): boolean (default: `false`) — `false` = dry run, `true` = real charge<br>`customerMessage` (optional): string — message appended to charge description |
| Add Add-On | Attach an add-on to an existing booking | `bookingId` (required): string<br>`addonId` (required): string<br>`quantity` (required): string — e.g. `"4"` |
| Remove Add-On | Cancel an add-on on an existing booking | `bookingId` (required): string<br>`addonOptionId` (required): string — the `addonOptionId` from Get All Add-Ons<br>`quantity` (required): string — e.g. `"1"` |
| Get All Add-Ons | List the add-ons attached to a booking | `bookingId` (required): string<br>`showInternal` (optional): boolean (default: `false`) — return the detailed internal add-on model instead of the grouped result |
| Get All Guests | List the guests on a booking | `bookingId` (required): string |
| Create Booking | Create a new booking from an external system | `externalId` (required): string — unique import ID from external system<br>`product` (required): string — product name or ID<br>`tickets` (required): string — e.g. `"2x Adult, 1x Child"` (must match Peek Pro ticket types exactly)<br>`date` (required): dateTime<br>`start` (required): string — local time, e.g. `"4:30pm"`<br>`end` (required): string — local time, e.g. `"5:30pm"`<br>`customerName` (required): string<br>`email` (optional): string<br>`phone` (optional): string — e.g. `"+15555555555"`<br>`notes` (optional): string<br>`postalCode` (optional): string<br>`country` (optional): string — 2-letter code, e.g. `"US"`<br>`optinMarketing` (optional): boolean (default: `false`)<br>`optinSms` (optional): boolean (default: `false`)<br>`shouldSendEmails` (optional): boolean (default: `false`)<br>`markBookingAsPaid` (optional): boolean (default: `false`)<br>`parentOrderId` (optional): string — order ID to add this booking to (starts with `"O-"` or `"o_"`)<br>`resellerId` (optional): string — attribute the booking to a reseller; channel ID `chn_…` (channel-level) or agent ID `chnag_…` from Reseller → Get All. An unknown ID fails creation. Must not be sent with `parentOrderId` (server rejects). Blank/whitespace omits it from the body<br>`promoCode` (optional): string — discount code applied to the quote; an invalid code fails creation. Must not be sent with `parentOrderId` (server rejects). Blank/whitespace omits it from the body. Requires the operator to enable the "create booking with promo code" permission in connector settings, else the request is rejected<br>`partialPaymentAmount` (optional, visible when `markBookingAsPaid` is `true`): string — partial payment amount to apply<br>`listPrice` (optional): string — override the booking's list price; blank uses the product's default pricing. Sent as a string so formatted values like `"1,000"`/`"10.00"` are preserved (a JSON number would drop commas and 500 the connector). Omitted from the body when blank<br>`customQuestionAnswers` (optional collection, `multipleValues`): one entry per answered question, each with `questionIdOrText` (question ID `cq_…` or exact text) and `value` (TEXT: free text; CHECK_BOX: `yes`/`no`; SELECT_ONE/LOCATION: option ID `cqao_…` or option value). Get IDs from Product → Get Custom Questions; per-guest questions unsupported |

---

### Custom Question

| Action | Description | Parameters |
|--------|-------------|------------|
| Get All | List every custom question defined on the account across all activities (question definitions, not customer answers); returns question and option IDs used when answering on Create Booking | _(none)_ |

---

### Daily Note

| Action | Description | Parameters |
|--------|-------------|------------|
| Get Today's Note | Retrieve today's daily note | _(none)_ |
| Set Today's Note | Create or replace today's daily note | `note` (required): string |

---

### Log

| Action | Description | Parameters |
|--------|-------------|------------|
| Create Log Entry | Record a workflow error or info entry in the operator's Autopilot audit log | `message` (required): string — capped at 2000 characters<br>`level` (optional): `error` \| `info` (default: `info`)<br>`source` (optional): string — workflow name/identifier shown as the entry's resource ID, capped at 200 characters |

---

### Membership

| Action | Description | Parameters |
|--------|-------------|------------|
| Get All | List all membership variants configured on the account (one item per variant) | _(none)_ |
| Create | Purchase a membership for a customer | `membershipVariantId` (required): string — the `membershipVariantId` from Get All<br>`email` (required): string — valid email format<br>`importId` (required): string — idempotency key; stable unique ID for this purchase (re-sending will not create a second membership)<br>**Additional Fields** (optional collection, only sent when provided):<br>`country`: string — 2-letter country code (e.g. `US`)<br>`address`: string — customer's formatted address<br>`membershipCode`: string — desired membership code<br>`phone`: string — formatted phone (e.g. `+14155555555`)<br>`customerName`: string — customer's name |

---

### Product

| Action | Description | Parameters |
|--------|-------------|------------|
| Get All | List all products | _(none)_ |
| Get One | Retrieve a single product by ID | `productId` (required): string |
| Get All Reviews | List customer reviews for a product (activity), newest first | `productId` (required): string<br>`reviewCount` (optional): number — 1–50 (default: `50`)<br>`reviewOffset` (optional): number — newest reviews to skip (default: `0`) |
| Get Review Summaries | Aggregate customer-review statistics for every product (activity), one entry per product; products with no reviews are included with `avgRating: null` and zero counts | _(none)_ |
| Get Custom Questions | List the custom questions configured on a product (activity); returns question and option IDs used when answering on Create Booking | `productId` (required): string |

---

### Promo Code

| Action | Description | Parameters |
|--------|-------------|------------|
| Get All | List all promo codes | _(none)_ |
| Create | Create a new promo code | `name` (required): string — display name<br>`code` (required): string — redemption code<br>`amount` (required): string — e.g. `"30.0"`<br>`discountType` (required): `fixed` \| `percent` (default: `fixed`)<br>`currency` (optional): string (default: `"USD"`) |

---

### Reseller

| Action | Description | Parameters |
|--------|-------------|------------|
| Get All | List all reseller channels. Each channel carries a nested `agents[]` array; each agent exposes an `id` (`chnag_…`), `name`, `email`, `phone`, and `internalNotes`. Use a channel's own `id` or an agent's `id` as the `resellerId` on Create Booking. | _(none)_ |

---

### Standalone & Add-On Sales

Peek `SoldItem` sales (display id `SI-…`): standalone retail/POS sales, booking add-on item sales, and charges. These are **not** bookings and never appear in the Booking operations — this is the only way to read them (e.g. revenue reconciliation).

| Action | Description | Parameters |
|--------|-------------|------------|
| List by Time Range | List standalone and add-on sales by purchase date | `startTime` (required): dateTime — inclusive lower bound of the purchase-date range<br>`endTime` (required): dateTime — inclusive upper bound; `startTime` must be before `endTime` and the span must be ≤ 28 days (else 400 `DATE_RANGE_TOO_LARGE`)<br>`noSensitiveCustomerData` (optional): boolean — when on, suppresses primary-guest PII (name/email/phone come back empty/null) |

---

### Timeslot

| Action | Description | Parameters |
|--------|-------------|------------|
| Get All for Date | Retrieve timeslots for a product on a given date | `date` (required): dateTime<br>`productId` (required): string<br>`filterBookings` (optional): `all` \| `withBookings` \| `withoutBookings` (default: `withBookings`) |
| Get One | Retrieve a single timeslot by ID | `timeslotId` (required): string |
| Set Availability Status | Block, open, or mark a timeslot as call-to-book | `timeslotId` (required): string<br>`status` (required): `BOOKABLE` \| `BLOCKED` \| `CALL_TO_BOOK` (default: `BOOKABLE`) |
| Set Notes | Set notes on a timeslot | `timeslotId` (required): string<br>`note` (required): string |
| Set Guide / Resource | Assign or unassign guides or resources to timeslots | `timeslotIds` (required): string[] — one or more timeslot IDs<br>`guideOrResourceIds` (required): string[] — one or more guide/resource IDs<br>`assignOrUnassign` (required): `assign` \| `unassign` (default: `assign`) |

---

### User

| Action | Description | Parameters |
|--------|-------------|------------|
| Get All | List all users | _(none)_ |
| Get One | Retrieve a single user by ID | `userId` (required): string |

---

## Peek Pro Trigger (Webhook Node)

Registers a webhook with Peek Pro and fires whenever the selected event occurs. The node rejects localhost URLs and cleans up the webhook subscription when deactivated.

**Output shape for each event:**

```json
{
  "event": { ... },
  "headers": { ... },
  "query": { ... },
  "timestamp": "<ISO 8601>"
}
```

### Events

| Event Name | Value | Description |
|-----------|-------|-------------|
| On Any Booking Change | `booking.updated` | Fires when a booking is created or updated |
| On Booking Cancelled | `booking.cancelled` | Fires when a booking is cancelled |
| On Booking Checked In | `booking.checked_in` | Fires when a booking is checked in |
| On Booking Created | `booking.created` | Fires when a new booking is created |
| On Booking Rescheduled | `booking.rescheduled` | Fires when a booking is rescheduled |
| On Data Push From Focus App | `focus.data` | Fires when the Peek Pro Focus app pushes data |
| On Data Push From Peek Pro Backend | `backend.data` | Fires when the Peek Pro backend pushes data |
| On Waiver Signed | `waiver.signed` | Fires when a guest signs a waiver |
