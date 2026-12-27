import { Network } from "lucide-react";
import ComingSoonPage from "@/components/ComingSoonPage";

export const metadata = { title: "عیب‌یابی پروتکل CANBUS ماشین‌آلات" };

export default function Page() {
  return (
    <ComingSoonPage
      icon={Network}
      title={metadata.title}
      description="به‌زودی دربارهٔ شناسایی اختلال در ارتباط بین کنترلرهای ماشین‌آلات بیشتر می‌خوانید."
    />
  );
}
