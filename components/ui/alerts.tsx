import { InfoIcon } from "lucide-react";

export const ErrorAlert = ({ error }: { error: string }) => {
  return (
    <div className="flex gap-3 bg-red-200/50 justify-center text-center text-red-700 boder p-3 border-red-700 rounded-2xl">
      <InfoIcon size={18} />
      {error}
    </div>
  );
};