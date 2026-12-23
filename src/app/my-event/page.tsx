import { redirect } from "next/navigation";
import { getServerSession } from "@/shared/auth/session";
import { MyEventDashboard } from "@/features/booking";

export default async function MyEventPage() {
  const session = await getServerSession();
  if (!session) {
    redirect("/auth?next=/my-event");
  }
  return <MyEventDashboard session={session} />;
}
