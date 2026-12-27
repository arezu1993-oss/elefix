import { Cable } from "lucide-react";
import ComingSoonPage from "@/components/ComingSoonPage";

export const metadata = { title: "عیب‌یابی سیم‌کشی ماشین‌آلات راه‌سازی و کشاورزی" };

export default function Page() {
  return (
    <ComingSoonPage
      icon={Cable}
      title={metadata.title}
      description="به‌زودی با روش بررسی سیم‌کشی و شناسایی اتصالی و قطعی در ماشین‌آلات آشنا می‌شوید."
    />
  );
}
