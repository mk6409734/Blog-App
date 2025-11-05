import { Spinner } from "@/components/ui/spinner"

const loading = () => {
  return (
    <div className="flex items-center justify-center h-screen w-full">
      <Spinner className="size-10" />
    </div>
  );
}
export default loading