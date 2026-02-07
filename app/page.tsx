import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await auth();
  if (session?.user) {
    redirect(`/tenants/${session.user.tenantSlug}/dashboard`);
  }
  redirect('/login');
}
