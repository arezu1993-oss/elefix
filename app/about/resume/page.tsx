import { FileText } from "lucide-react";
import ComingSoonPage from "@/components/ComingSoonPage";

export const metadata = { title: "سوابق" };

export default function Page() {
  return (
    <ComingSoonPage
      icon={FileText}
      title={metadata.title}
      description="به‌زودی دربارهٔ پیشینه و تجربه‌های کاری تیم الفیکس بیشتر می‌خوانید."
    />
  );
}
