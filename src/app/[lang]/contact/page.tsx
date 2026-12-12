import { pageMetadata } from "@/lib/seo";
import Page from "@/components/contact-page";

export const generateMetadata = pageMetadata({
  en: ["Join Yoga Classes in Dhaka", "Join a yoga class in Dhanmondi, Dhaka or online. Message the Bangladesh Yoga Foundation on WhatsApp to ask about a course or session."],
  bn: ["ঢাকায় যোগ ক্লাসে যোগ দিন", "ধানমন্ডি, ঢাকায় বা অনলাইনে যোগ ক্লাসে যোগ দিন। কোর্স বা সেশন সম্পর্কে জানতে হোয়াটসঅ্যাপে বাংলাদেশ যোগ ফাউন্ডেশনকে বার্তা পাঠান।"],
}, "/contact");

export default function ContactRoute() {
  return <Page />;
}
