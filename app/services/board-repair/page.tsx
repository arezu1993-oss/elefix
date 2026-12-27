import { CircuitBoard } from "lucide-react";
import ComingSoonPage from "@/components/ComingSoonPage";

export const metadata = { title: "تعمیرات تخصصی بردهای الکترونیکی" };

export default function Page() {
  return (
    <ComingSoonPage
      icon={CircuitBoard}
      title={metadata.title}
      description="به‌زودی مراحل عیب‌یابی، تعمیر و آزمایش بردهای الکترونیکی را اینجا می‌خوانید."
    />
  );
}
