import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BriefcaseBusiness,
  LayoutDashboard,
  Bell,
  SearchCheck,
  BarChart3,
  CalendarCheck,
} from "lucide-react";
import Link from "next/link";
import ImageTabs from "@/components/ui/imagetabs";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white ">
      <main className="flex-1">
        {/* Hero Section*/}
        <section className="container mx-auto px-4 py-32">
          <div className="text-4xl text-zinc-900 font-bold text-center">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="text-6xl font-bold mb-6 ">
                A better way to track your job applications
              </h1>

              <p className="text-lg21 text-gray-400 mb-10">
                Capture and manage all your job applications in one place.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4">
              <Link href="/sign-up">
                <Button className="px-4 py-6 text-lg bg-blue-700 font-semibold">
                  Start for free <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>

              <p className="text-sm text-gray-500 mt-2">
                Free forever. No credit card required.
              </p>
            </div>
          </div>
        </section>
        {/*Hero Image Section*/}
        <ImageTabs />

        {/* Feature Section */}
        <section className="border-t bg-gray-50/50 py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-6xl">
              {/* Section heading */}
              <div className="mx-auto mb-16 max-w-2xl text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
                  Everything you need
                </p>

                <h2 className="text-4xl font-bold tracking-tight text-zinc-900">
                  Take control of your job search
                </h2>

                <p className="mt-4 text-lg text-gray-500">
                  Stop managing applications across spreadsheets and scattered
                  notes. Keep everything organized in one simple workspace.
                </p>
              </div>

              {/* Features */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Feature 1 */}
                <div className="
                  group rounded-2xl border bg-white 
                  p-7 shadow-sm transition-all hover:-translate-y-1 
                  hover:shadow-lg"
                >
                  <div className="
                    mb-5 flex h-12 w-12 items-center justify-center 
                    rounded-xl bg-blue-50 text-blue-600 
                    transition-colors group-hover:bg-blue-600 
                    group-hover:text-white"
                  >
                    <BriefcaseBusiness className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-semibold text-zinc-900">
                    Track every application
                  </h3>

                  <p className="mt-3 leading-7 text-gray-500">
                    Keep all your job applications in one place with company
                    names, positions, links, deadlines, and application status.
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="
                  group rounded-2xl border bg-white p-7 
                  shadow-sm transition-all hover:-translate-y-1 
                  hover:shadow-lg"
                >
                  <div className="
                    mb-5 flex h-12 w-12 items-center justify-center 
                    rounded-xl bg-blue-50 text-blue-600 
                    transition-colors group-hover:bg-blue-600 
                    group-hover:text-white"
                  >
                    <LayoutDashboard className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-semibold text-zinc-900">
                    Organize your job search
                  </h3>

                  <p className="mt-3 leading-7 text-gray-500">
                    See exactly where every application stands and move
                    opportunities through your hiring pipeline with ease.
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="
                  group rounded-2xl border bg-white p-7 
                  shadow-sm transition-all hover:-translate-y-1 
                  hover:shadow-lg"
                >
                  <div className="
                    mb-5 flex h-12 w-12 items-center justify-center 
                    rounded-xl bg-blue-50 text-blue-600 
                    transition-colors group-hover:bg-blue-600 
                    group-hover:text-white"
                  >
                    <Bell className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-semibold text-zinc-900">
                    Never miss a follow-up
                  </h3>

                  <p className="mt-3 leading-7 text-gray-500">
                    Keep track of interviews, follow-ups, deadlines, and
                    important dates so you always know what needs your
                    attention.
                  </p>
                </div>

                {/* Feature 4 */}
                <div className="
                  group rounded-2xl border bg-white p-7 shadow-sm 
                  transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="
                    mb-5 flex h-12 w-12 items-center justify-center 
                    rounded-xl bg-blue-50 text-blue-600 transition-colors 
                    group-hover:bg-blue-600 group-hover:text-white"
                  >
                    <SearchCheck className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-semibold text-zinc-900">
                    Find opportunities faster
                  </h3>

                  <p className="mt-3 leading-7 text-gray-500">
                    Quickly search and filter your applications to find exactly
                    what you are looking for without digging through
                    spreadsheets.
                  </p>
                </div>

                {/* Feature 5 */}
                <div className="
                  group rounded-2xl border bg-white p-7 
                  shadow-sm transition-all hover:-translate-y-1 
                  hover:shadow-lg"
                >
                  <div className="
                    mb-5 flex h-12 w-12 items-center justify-center 
                    rounded-xl bg-blue-50 text-blue-600 transition-colors 
                    group-hover:bg-blue-600 group-hover:text-white"
                  >
                    <BarChart3 className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-semibold text-zinc-900">
                    Understand your progress
                  </h3>

                  <p className="mt-3 leading-7 text-gray-500">
                    See how many applications you have submitted, interviews
                    you have landed, and where you can improve your job search.
                  </p>
                </div>

                {/* Feature 6 */}
                <div className="
                  group rounded-2xl border bg-white p-7 shadow-sm 
                  transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="
                    mb-5 flex h-12 w-12 items-center justify-center rounded-xl 
                    bg-blue-50 text-blue-600 transition-colors 
                    group-hover:bg-blue-600 group-hover:text-white"
                  >
                    <CalendarCheck className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-semibold text-zinc-900">
                    Stay on schedule
                  </h3>

                  <p className="mt-3 leading-7 text-gray-500">
                    Keep interviews, application deadlines, and follow-up tasks
                    organized so nothing important slips through the cracks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
