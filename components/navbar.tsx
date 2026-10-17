"use client";

import { Button } from "./ui/button";
import Image from "next/image";
import Link from "next/link"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuGroup, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuTrigger 
} from "./ui/dropdown-menu";
import { LogOut } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { authClient } from "@/lib/auth/client-auth"; 
import { useRouter } from "next/navigation";



export  default function  Navbar() {
  const {data: session} = authClient.useSession();
  const router = useRouter();

  const handleSignout = async () =>{
    try{
      const result = await authClient.signOut()
      if(result.data?.success){
        router.push("/")
      }
     
    }catch(error){
      console.error(`Error on signout: ${error}`)
      throw new Error("Something went wrong, Please try again later")
    }
  }
  
  return (
    <nav className="border-b border-gray-100">
      <div className="container flex mx-auto items-center px-4 py-4 gap-3 justify-between">
        <figure>
          <Link href="/" className="flex items-center justify-center gap-2">
            <Image
              src="/logo.png"
              loading="eager"
              alt="Your company logo"
              width={55}
              height={55}
            />
            <span className="text-xl font-semibold  tracking-tight">
              Tracker
            </span>
          </Link>
        </figure>
        {session?.user ? (
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button className="px-6 py-4 rounded-md bg-zinc-700  text-white font-bold hover:bg-zinc-800">
                Dashboard
              </Button>
            </Link>

            <DropdownMenu>
              {/* Trigger Button with Focus Ring */}
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    className="
                      relative h-10 w-10 rounded-full p-0
                      ring-offset-background transition-colors
                      hover:opacity-90 focus-visible:outline-none focus-visible:ring-2
                      focus-visible:ring-ring focus-visible:ring-offset-2
                    "
                  >
                    <Avatar className="h-10 w-10 border border-border ">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                        {session.user.name?.charAt(0).toUpperCase() ?? "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                }
              />

              {/* Dropdown Menu Content */}
              <DropdownMenuGroup>
                <DropdownMenuContent
                  align="end"
                  className="w-56 p-1.5 rounded-xl border border-border/60 bg-popover text-popover-foreground shadow-lg backdrop-blur-md"
                >
                  {/* Header: User Info */}
                  <DropdownMenuLabel className="px-2.5 py-4">
                    <div className="flex flex-col space-y-2">
                      <p className="text-sm font-medium leading-none text-foreground">
                        {session.user.name}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground ">
                        {session.user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>

                  <div className="h-px my-1 bg-border/60" />

                  {/* Menu Actions */}
                  <DropdownMenuItem
                    onClick={handleSignout}
                    className="
                      flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium
                      text-destructive transition-colors cursor-pointer
                      hover:bg-destructive/10 hover:text-destructive focus:bg-destructive/10 focus:text-destructive
                    "
                  >
                    <LogOut className="h-4 w-4 shrink-0" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenuGroup>
            </DropdownMenu>
          </div>
        ) : (
          <div className="flex items-center gap-7">
            <Link href="/sign-in" className="underline">
              Log In
            </Link>

            <Link href="/sign-up">
              <Button className="px-4 py-5 bg-blue-700 font-bold">
                Start for free
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
