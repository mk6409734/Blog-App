"use client";
import Link from "next/link";
import { Button } from "../../ui/button";
import { SearchInput } from "./Search-input";
import { ToggleMode } from "./ToggleMode";
import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { IoMenuOutline } from "react-icons/io5";
import { AiOutlineMenu } from "react-icons/ai";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { searchAction } from "../../../../actions/search";
export const Navbar = () => {
  const [ismobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <div className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* left section */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center space-x-2">
              <span className="font-bold text-xl pr-2 md:p-0 md:text-2xl bg-linear-to-r from-purple-600 to bg-indigo-700 dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent">
                <span>M</span>
                <span>Code</span>
              </span>
            </Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/articles"
              className="text-sm font-medium text-foreground transition-colors hover:text-foreground"
            >
              Articles
            </Link>
            <Link
              href="/tutorial"
              className="text-sm font-medium text-foreground transition-colors hover:text-foreground"
            >
              Tutorial
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-foreground transition-colors hover:text-foreground"
            >
              About
            </Link>
            <Link
              href="/dashboard"
              className="text-sm font-medium text-foreground transition-colors hover:text-foreground"
            >
              Dashboard
            </Link>
          </div>
          {/* right section  */}
          <div className="flex items-center gap-4">
            <SearchInput />
            <div className="hidden md:block">
              <ToggleMode />
            </div>

            {/* User Action  */}
            <SignedIn>
              <UserButton />
            </SignedIn>
            <SignedOut>
              <div className="hidden md:flex items-center gap-2">
                <SignInButton>
                  <Button variant={"outline"}>Login</Button>
                </SignInButton>
                <SignUpButton>
                  <Button>SignUp</Button>
                </SignUpButton>
              </div>
            </SignedOut>
          </div>

          {/* Mobile Menu Button  */}
          <div className="pl-2">
            <Button
              variant={"outline"}
              size={"icon"}
              onClick={() => setIsMobileMenuOpen(!ismobileMenuOpen)}
              className="md:hidden text-muted-foreground hover:text-foreground"
            >
              {ismobileMenuOpen ? <IoClose /> : <AiOutlineMenu />}
            </Button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {ismobileMenuOpen && (
        <div className="md:hidden py-4 space-y-4 border-t">
          {/* Search Bar (Mobile) */}
          <div className="px-4 flex  justify-center gap-5">
            <form action={searchAction} className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                name="search"
                placeholder="Search articles..."
                className="pl-10 w-full focus-visible:ring-1"
              />
            </form>
            <ToggleMode />
          </div>

          {/* Mobile Navigation Links */}
          <div className="space-y-2 px-4">
            <Link
              href="/articles"
              className="block px-3 py-2 text-base font-medium text-foreground"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Articles
            </Link>
            <Link
              href="/tutorials"
              className="block px-3 py-2 text-base font-medium text-foreground"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Tutorials
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2 text-base font-medium text-foreground"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/dashboard"
              className="block px-3 py-2 text-base font-medium text-foreground"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Dashboard
            </Link>
          </div>

          {/* Mobile Auth Buttons */}
          <SignedOut>
            <div className="px-4 flex flex-col gap-2">
              <SignInButton>
                <Button variant="outline" className="w-full">
                  Login
                </Button>
              </SignInButton>
              <SignUpButton>
                <Button className="w-full">Sign up</Button>
              </SignUpButton>
            </div>
          </SignedOut>
        </div>
      )}
    </div>
  );
};
