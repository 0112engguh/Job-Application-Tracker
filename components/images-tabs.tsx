"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function ImageTabs() {
  const [activeTab, setActiveTab] = useState("organize");

  return(
    <section className="border-t bg-white py-16">
          <div className="cotainer mx-auto px-4">
            <div className="mx-auto max-w-6xl">
              <div className="flex gap-2 justify-center mb-8">
                <Button onClick={() => setActiveTab("organize")} className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab === "organize" ? "bg-primary text-white": "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}>Organize Applications</Button>
                <Button onClick={() => setActiveTab("hired")} className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab === "hired" ? "bg-primary text-white": "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}>Get Hired</Button>
                <Button onClick={() => setActiveTab("boards")} className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab === "boards" ? "bg-primary text-white": "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}>Manage Board</Button>
              </div>
              <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg border border-gray-300 shadow-xl">
                {activeTab === "organize" &&(
                  <Image src="/hero-images/hero1.png" alt="Organize Applications" width={1200} height={800}/>
                )}
                {activeTab === "hired" &&(
                  <Image src="/hero-images/hero2.png" alt="Organize Applications" width={1200} height={800}/>
                )}
                {activeTab === "boards" &&(
                  <Image src="/hero-images/hero3.png" alt="Organize Applications" width={1200} height={800}/>
                )}
              </div>
            </div>
          </div>
      </section>
  );
}