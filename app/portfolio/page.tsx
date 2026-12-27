import { BriefcaseBusiness } from "lucide-react";
import ComingSoonPage from "@/components/ComingSoonPage";

export const metadata = { title: "پروژه‌ها و نمونه‌کارها" };

export default function Page() {
  return (
    <ComingSoonPage
      icon={BriefcaseBusiness}
      title={metadata.title}
      description="به‌زودی می‌توانید تصاویر و جزئیات پروژه‌های انجام‌شدهٔ الفیکس را اینجا ببینید."
    />
  );
}
