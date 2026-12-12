import { pageMetadata } from "@/lib/seo";
import PolicyPage from "@/components/policy-page";

export const generateMetadata = pageMetadata({
  en: ["Refund policy", "How refunds work for Bangladesh Yoga Foundation yoga courses and sessions: when you can ask for one and how we pay you back."],
  bn: ["রিফান্ড নীতি", "বাংলাদেশ যোগ ফাউন্ডেশনের যোগ কোর্স ও সেশনের রিফান্ড কীভাবে কাজ করে: কখন চাইতে পারেন আর কীভাবে টাকা ফেরত দিই।"],
}, "/refund");

export default function Page() {
  return <PolicyPage k="refund" />;
}
