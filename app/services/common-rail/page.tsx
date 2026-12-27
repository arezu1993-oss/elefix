import { Fuel } from "lucide-react";
import ComingSoonPage from "@/components/ComingSoonPage";

export const metadata = { title: "عیب‌یابی سیستم سوخت‌رسانی کامان‌ریل موتورهای دیزل" };

export default function Page() {
  return (
    <ComingSoonPage
      icon={Fuel}
      title={metadata.title}
      description="به‌زودی با نحوهٔ بررسی فشار سوخت و تشخیص ایرادهای سیستم کامان‌ریل آشنا می‌شوید."
    />
  );
}
