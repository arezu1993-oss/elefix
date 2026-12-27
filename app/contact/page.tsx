import { Phone } from "lucide-react";
import ComingSoonPage from "@/components/ComingSoonPage";

export const metadata = { title: "تماس با ما" };

export default function ContactPage() {
  return (
    <ComingSoonPage
      icon={Phone}
      title={metadata.title}
      description="به‌زودی می‌توانید از همین صفحه برای تیم الفیکس پیام بفرستید."
    />
  );
}
