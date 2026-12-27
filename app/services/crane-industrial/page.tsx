import { MonitorCog } from "lucide-react";
import ComingSoonPage from "@/components/ComingSoonPage";

export const metadata = { title: "طراحی، ساخت و نصب سیستم‌های مانیتورینگ" };

export default function Page() {
  return (
    <ComingSoonPage
      icon={MonitorCog}
      title={metadata.title}
      description="به‌زودی با مراحل طراحی و راه‌اندازی سیستم‌های پایش عملکرد ماشین‌آلات آشنا می‌شوید."
    />
  );
}
