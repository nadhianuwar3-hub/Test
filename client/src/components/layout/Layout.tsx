import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CustomCursor from "../ui/CustomCursor";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex flex-col min-h-screen bg-background text-foreground overflow-hidden">
      <CustomCursor />
      <Navbar />
      <div className="flex-grow flex flex-col relative z-10">
        {children}
      </div>
      <Footer />
    </div>
  );
}
