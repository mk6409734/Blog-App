"use client"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BarChart, FileText, LayoutDashboard, MessageCircle, Settings } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import { useState } from "react";

const LeftSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant={"outline"} className="md:hidden m-4">
            <LayoutDashboard className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[250px]">
          <DashboardSidebar />
        </SheetContent>
      </Sheet>
      <div className="hidden md:block h-screen w-[250px] border-r bg-background">
        <DashboardSidebar/>
      </div>
    </div>
  );
};
export default LeftSidebar;

const DashboardSidebar = () => {
  return (
    <div className="h-full px-4 py-6">
      <div className="flex items-center gap-2 mb-8 px-2">
        <Link href="/">
          <span className="font-bold text-2xl bg-linear-to-r from-purple-600 to-indigo-700 dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent">
            MCode
          </span>
        </Link>
      </div>

      <nav>
        <Link href={"/dashboard"}>
          <Button variant={"ghost"} className="w-full justify-start">
            <LayoutDashboard className="h-5 w-5 mr-2" />
            Overview
          </Button>
        </Link>
        <Link href={"/dashboard/articles/create"}>
          <Button variant={"ghost"} className="w-full justify-start">
            <FileText className="h-5 w-5 mr-2" />
            Articles
          </Button>
        </Link>
        <Link href={"/comment"}>
          <Button variant={"ghost"} className="w-full justify-start">
            <MessageCircle className="h-5 w-5 mr-2" />
            Comments
          </Button>
        </Link>
        <Link href={"/analytic"}>
          <Button variant={"ghost"} className="w-full justify-start">
            <BarChart className="h-5 w-5 mr-2" />
            Analytics
          </Button>
        </Link>
        <Link href={"/setting"}>
          <Button variant={"ghost"} className="w-full justify-start">
            <Settings className="h-5 w-5 mr-2" />
           Settings
          </Button>
        </Link>
      </nav>
    </div>
  );
};
