import { auth } from "@/lib/auth";
import NavbarClient from "@/components/ui/NavbarClien";

export default async function NavbarWrapper() {
  const session = await auth();
  return <NavbarClient session={session} />;
}
