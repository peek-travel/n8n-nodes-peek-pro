export const resourceBooking = 'booking';
export const resourceProduct = 'product';
export const resourceUser = 'user';
export const resourceAccount = 'account';
export const resourceTimeslot = 'timeslot';
export const resourceDailyNote = 'dailyNote';
export const resourceReseller = 'reseller';
export const resourcePromoCode = 'promoCode';
export const resourceMembership = 'membership';
export const resourceLog = 'log';
export const resourceCustomQuestion = 'customQuestion';
export const resourceAddonSale = 'addonSale';

export const actionBookingGetOne = 'get: booking';
export const actionBookingGetRange = 'getMany: bookings (dates)';
export const actionBookingGetTimeslot = 'getMany: bookings (timeslot)';
export const actionBookingUpdateNotes = 'set: booking notes';
export const actionBookingUpdateCheckin = 'set: booking checkin';
export const actionBookingCreateBooking = 'create: booking';
export const actionBookingCancel = 'cancel: booking';
export const actionBookingGetPaymentsOnFile = 'get: booking payments on file';
export const actionBookingMakePayment = 'create: booking payment';
export const actionBookingRefundPayment = 'create: booking refund';
export const actionBookingGetInvoiceLink = 'get: booking invoice link';
export const actionBookingAddAddon = 'create: booking addon';
export const actionBookingRemoveAddon = 'delete: booking addon';
export const actionBookingListAddons = 'getAll: booking addons';
export const actionBookingGetGuests = 'getAll: booking guests';

export const actionUserGetOne = 'get: user';
export const actionUserGetAll = 'getAll: users';

export const actionDailyNoteGetToday = 'get: daily note';
export const actionDailyNoteSetToday = 'set: daily note';

export const actionAccountGetCurrent = 'get: current account';

export const actionTimeslotGetDate = 'getMany: timeslots';
export const actionTimeslotGetOne = 'get: timeslot';
export const actionTimeslotSetAvailability = 'set: timeslot availability';
export const actionTimeslotSetNotes = 'set: timeslot notes';
export const actionTimeslotSetGuide = 'set: timeslot guide';

export const actionProductGetAll = 'getAll: products';
export const actionProductGetOne = 'get: product';
export const actionProductGetReviews = 'getAll: product reviews';
export const actionProductGetReviewSummaries = 'getAll: product review summaries';
export const actionProductGetCustomQuestions = 'getAll: product custom questions';

export const actionResellerGetAll = 'getAll: reseller';

export const actionPromoCodeGetAll = 'getAll: promoCode';
export const actionPromoCodeCreate = 'create: promoCode';

export const actionMembershipGetAll = 'getAll: memberships';
export const actionMembershipCreate = 'create: membership';

export const actionLogCreate = 'create: log';

export const actionCustomQuestionGetAll = 'getAll: custom questions';

export const actionAddonSaleGetRange = 'getMany: addon sales (dates)';
