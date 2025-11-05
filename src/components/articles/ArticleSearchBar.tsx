'use client'

import { Search } from "lucide-react";
import { Input } from "../ui/input";
import { useSearchParams } from "next/navigation";
import { searchAction } from "../../../actions/search";

const ArticleSearchBar = () => {
  const searchParams = useSearchParams(); 
   
  return (
    <form action={searchAction} className="mx-auto max-w-2xl">
      <div className="relative">
        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-2" />
        <Input
          type="text"
          name="search"
          defaultValue={searchParams.get("search") || ""}
          placeholder="Search article..."
          className="w-full pl-10 pr-4 py-6 text-lg focus-visible:ring-1"
        />
      </div>
    </form>
  );
};
export default ArticleSearchBar;
