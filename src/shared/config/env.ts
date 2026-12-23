export const APP_CONFIG = {
  eventName: "AWS Student Community Day Mangaluru",
  shortName: "AWS SCD Mangaluru",
  tentativeDate: "Saturday, 20 March 2027",
  venue: "Yenepoya University, Deralakatte Campus, Mangaluru",
  organiser: "AWS Student Builder Group at Yenepoya University",
  ticketPriceInr: 399,
  seatLimit: 500,
  konfhubCheckoutUrl:
    process.env.NEXT_PUBLIC_KONFHUB_CHECKOUT_URL ||
    "https://konfhub.com",
  useMockBooking: process.env.NEXT_PUBLIC_USE_MOCK_BOOKING !== "false",
} as const;
