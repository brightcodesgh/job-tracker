"use client";

import { useState } from "react";
import { Button } from "./button";
import Image  from  "next/image";

export default function ImageTabs(){
    const [activeTab, setActiveTab] = useState("organize") // organize, hired, boards
    
    return (
      <section className="border-t py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            {/*Tabs*/}
            <div className="flex gap-4 justify-center mb-8">
              <Button
                onClick={() => setActiveTab("organize")}
                className={`
                    rounded-lg px-6 py-5 text-sm 
                    font-medium transition-colors 
                    bg-blue-700 hover:bg-blue-600 hover:text-white
                    ${
                      activeTab === "organize"
                        ? "bg-blue-700"
                        : "bg-gray-100 text-zinc-800 hover:text-white"
                    }
                  `}
              >
                Organize Applications
              </Button>

              <Button
                onClick={() => setActiveTab("hired")}
                className={`
                    rounded-lg px-6 py-5 text-sm 
                    font-medium transition-colors 
                    bg-blue-700 hover:bg-blue-600 hover:text-white
                    ${
                      activeTab === "hired"
                        ? "bg-blue-700"
                        : "bg-gray-100 text-zinc-800 hover:text-white"
                    }
                  `}
              >
                Get Hired
              </Button>

              <Button
                onClick={() => setActiveTab("boards")}
                className={`
                    rounded-lg px-6 py-5 text-sm 
                    font-medium transition-colors 
                    bg-blue-700 hover:bg-blue-600 hover:text-white
                    ${
                      activeTab === "boards"
                        ? "bg-blue-700"
                        : "bg-gray-100 text-zinc-800 hover:text-white"
                    }
                  `}
              >
                Manage Boards
              </Button>
            </div>
            <div
              className="
                  relative mx-auto max-w-5xl 
                  overflow-hidden rounded-lg
                  border border-gray-100 shadow-xl
                "
            >
              {activeTab === "organize" && (
                <Image src="/logo.png" alt="Images" width={40} height={40} />
              )}

              {activeTab === "hired" && (
                <Image src="/logo.png" alt="Images" width={40} height={40} />
              )}
              {activeTab === "boards" && (
                <Image src="/logo.png" alt="Images" width={40} height={40} />
              )}
            </div>
          </div>
        </div>
      </section>
    );
}