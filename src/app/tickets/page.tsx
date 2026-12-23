import { redirect } from "next/navigation";
import { getServerSession } from "@/shared/auth/session";
import { TicketsPanel } from "@/features/booking";

export default async function TicketsPage() {
  const session = await getServerSession();
  if (!session) {
    redirect("/auth?next=/tickets");
  }
  return <TicketsPanel session={session} />;
}
