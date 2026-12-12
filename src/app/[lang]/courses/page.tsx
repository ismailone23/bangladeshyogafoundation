import { pageMetadata } from "@/lib/seo";
import Page from "@/components/courses-page";

export const generateMetadata = pageMetadata({
  en: ["Yoga Courses in Dhaka", "Beginner and all-level yoga courses in Dhaka and online across Bangladesh: Yoga Foundations, Daily Practice, and Breath and Stillness."],
  bn: ["ঢাকায় যোগ কোর্স", "ঢাকায় ও অনলাইনে নতুন ও সব স্তরের জন্য যোগ কোর্স: যোগের ভিত্তি, প্রতিদিনের অনুশীলন, শ্বাস ও স্থিরতা।"],
}, "/courses");

export default function CoursesRoute() {
  return <Page />;
}
