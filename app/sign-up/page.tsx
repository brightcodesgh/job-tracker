"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { authClient } from "@/lib/auth/client-auth";
import { useState } from "react";
import { ErrorAlert } from "@/components/ui/alerts";
import { useRouter } from "next/navigation";

export default function SignUp() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        setError("");
        setLoading(true);
        
        const formData = new FormData(e.currentTarget);

        try{
            const name = formData.get("name")?.toString() ?? "";
            const email = formData.get("email")?.toString() ?? "";
            const password = formData.get("password")?.toString() ?? "";

            const result = await authClient.signUp.email({
                name,
                email,
                password
            });

            if(result.error){
                setError(result.error.message ?? "Failed to sign up")
            } else {
                router.push("/dashboard");
            }

        }catch(err){
            console.log(`Signup Error: ${err}`)
            setError("An unexpected error occured")

        }finally{
            setLoading(false)
        }
    }


  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <Card size="sm" className="w-full max-w-lg p-4">
        <CardHeader>
          <CardTitle className="text-2xl font-light uppercase p-3 ">
            Sign Up
          </CardTitle>

          <CardDescription className="text-center">
            Create an account and start tracking all your job applications and
            hires.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (<ErrorAlert error={error}/>) }
            
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Bryan Darks"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="space-y-2 mb-5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                minLength={8}
                placeholder="Create a password"
                required
              />
            </div>

            <div className="py-4">
              <Button
                type="submit"
                className="w-full h-10 px-12 rounded-md bg-blue-800"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Sign Up"}
              </Button>
            </div>
          </form>
        </CardContent>

        <CardFooter className="justify-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-medium text-blue-700 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}
