import { Lightbulb } from "lucide-react";
import ComingSoonPage from "@/components/ComingSoonPage";

export const metadata = { title: "نوآوری‌ها" };

export default function Page() {
  return (
    <ComingSoonPage
      icon={Lightbulb}
      title={metadata.title}
      description="به‌زودی با نوآوری‌ها و راهکارهای فنی تیم الفیکس آشنا می‌شوید."
    />
  );
}
