import { Construction } from "lucide-react";

interface Props {
  title: string;

  service: string;
}

export default function VendorPlaceholderPage({ title, service }: Props) {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold">{title}</h1>

      <div className="flex min-h-72 flex-col items-center justify-center rounded-xl border bg-white p-8 text-center">
        <Construction size={40} className="mb-4 text-gray-400" />

        <h2 className="font-semibold">Coming Soon</h2>

        <p className="mt-2 text-sm text-gray-500">
          This feature will be connected after implementing {service}.
        </p>
      </div>
    </div>
  );
}
