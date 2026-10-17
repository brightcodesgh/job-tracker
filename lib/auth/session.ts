import "server-only";
import { headers } from "next/headers";
import { auth } from "./auth";
import { redirect } from "next/navigation";

export async function getSession() {
  const result = await auth.api.getSession({
    headers: await headers(),
  });

  return result;
}

export const signout = async () => {
    const result = await auth.api.signOut({
        headers: await headers(),
    });
    if(result.success) {
        redirect("/sign-in")
    }
};