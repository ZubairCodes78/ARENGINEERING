import { Camera } from "lucide-react";

export default function MachineImagePending() {
  return (
    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 bg-light-gray text-primary">
      <Camera aria-hidden="true" className="h-9 w-9 text-secondary" strokeWidth={1.5} />
      <p className="font-heading text-lg font-semibold">Image coming soon</p>
    </div>
  );
}
