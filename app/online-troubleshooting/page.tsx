import { MonitorCheck } from "lucide-react";
import ComingSoonPage from "@/components/ComingSoonPage";

export const metadata = { title: "عیب‌یابی آنلاین" };

export default function Page() {
  return (
    <ComingSoonPage
      icon={MonitorCheck}
      title={metadata.title}
      description="به‌زودی می‌توانید از سامانهٔ عیب‌یابی آنلاین الفیکس استفاده کنید."
    />
  );
}
