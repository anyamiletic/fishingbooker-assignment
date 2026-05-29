import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
  BookingDraft,
  BookingReceipt,
  CardDetails,
  CustomerDetails,
  GroupSize,
  PaymentMethod,
} from './types';

type BookingState = {
  draft: BookingDraft;
  lastReceipt: BookingReceipt | null;
};

const emptyDraft: BookingDraft = {
  charterId: null,
  tripId: null,
  date: null,
  group: { adults: 2, children: 0 },
  customer: null,
  payment: null,
  card: null,
};

const initialState: BookingState = {
  draft: emptyDraft,
  lastReceipt: null,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setCharter(state, action: PayloadAction<number>) {
      state.draft.charterId = action.payload;
    },
    setTrip(state, action: PayloadAction<number>) {
      state.draft.tripId = action.payload;
    },
    setDate(state, action: PayloadAction<string>) {
      state.draft.date = action.payload;
    },
    setGroup(state, action: PayloadAction<GroupSize>) {
      state.draft.group = action.payload;
    },
    setCustomer(state, action: PayloadAction<CustomerDetails>) {
      state.draft.customer = action.payload;
    },
    setPayment(state, action: PayloadAction<PaymentMethod>) {
      state.draft.payment = action.payload;
    },
    setCard(state, action: PayloadAction<CardDetails>) {
      state.draft.card = action.payload;
    },
    completeBooking(state, action: PayloadAction<BookingReceipt>) {
      state.lastReceipt = action.payload;
      state.draft = emptyDraft;
    },
    resetDraft(state) {
      state.draft = emptyDraft;
    },
  },
});

export const {
  setCharter,
  setTrip,
  setDate,
  setGroup,
  setCustomer,
  setPayment,
  setCard,
  completeBooking,
  resetDraft,
} = bookingSlice.actions;

export default bookingSlice.reducer;
