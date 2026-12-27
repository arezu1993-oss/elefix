import { Activity } from "lucide-react";
import ComingSoonPage from "@/components/ComingSoonPage";

export const metadata = { title: "عیب‌یابی تخصصی برق موتورهای کامینز" };

export default function Page() {
  return (
    <ComingSoonPage
      icon={Activity}
      title={metadata.title}
      description="به‌زودی دربارهٔ بررسی حسگرها و مدارهای الکتریکی موتورهای کامینز بیشتر می‌خوانید."
    />
  );
}
