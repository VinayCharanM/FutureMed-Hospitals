import { PhoneCall } from "lucide-react";

export default function TopBanner() {
  return (
    <div className="bg-destructive text-destructive-foreground py-2 px-4 text-center text-sm font-medium z-50 relative">
      <div className="container mx-auto flex items-center justify-center gap-2">
        <PhoneCall className="w-4 h-4 animate-pulse" />
        <span>24/7 Emergency: <strong>+91 95737 38080</strong> | Open 24 Hours</span>
      </div>
    </div>
  );
}
