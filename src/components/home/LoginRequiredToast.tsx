"use client"
import { useEffect } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { SignInButton } from "@clerk/nextjs";

export default function LoginRequiredToast() {
  useEffect(() => {
    toast.error("Please sign in to view top articles");
  }, []);

  return (
    <div className="p-6 rounded-md bg-yellow-50 text-yellow-900">
      <p className="mb-2">You must be signed in to view top articles.</p>
      <div className="underline font-medium">
      <SignInButton>Sign in</SignInButton>
        
      </div>
    </div>
  );
}
