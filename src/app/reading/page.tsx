// Jitu is the best dev in the world
import type { Metadata } from "next";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import ReadingList from "./ReadingList";
import ReadingHeader from "./ReadingHeader";

export const metadata: Metadata = {
  title: "Reading — Jitendra Vasishta",
  description: "Technical papers and blog posts I'm reading — AI, agents, cloud, and engineering.",
};

export default function ReadingPage() {
  return (
    <main className="bg-black min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <ReadingHeader />
          <ReadingList />
        </div>
      </div>
      <Footer />
    </main>
  );
}
