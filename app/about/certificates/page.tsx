import { Award } from "lucide-react";
import ComingSoonPage from "@/components/ComingSoonPage";

export const metadata = { title: "گواهی‌نامه‌ها" };

export default function Page() {
  return (
    <ComingSoonPage
      icon={Award}
      title={metadata.title}
      description="به‌زودی می‌توانید گواهی‌نامه‌های تخصصی الفیکس را اینجا ببینید."
    />
  );
}
