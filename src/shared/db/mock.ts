export type BookingStatus =
  | "none"
  | "verifying"
  | "confirmed"
  | "failed"
  | "cancelled";

export interface MockBookingRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  campusId: string;
  college: string;
  designation: string;
  ticketType: string;
  verifiedAmountInr: number;
  bookingRef: string;
  konfhubTicketUrl: string;
  status: BookingStatus;
}

export const MOCK_CONFIRMED_BOOKING: MockBookingRecord = {
  id: "bk_mock_001",
  userId: "usr_mock_001",
  userName: "Dinesh Y.",
  userEmail: "dinesh@example.edu",
  campusId: "4YU23CS001",
  college: "Yenepoya Institute of Technology",
  designation: "Student Builder",
  ticketType: "Student Pass",
  verifiedAmountInr: 399,
  bookingRef: "SCD-MNG-2027-001",
  konfhubTicketUrl: "https://konfhub.com",
  status: "confirmed",
};
