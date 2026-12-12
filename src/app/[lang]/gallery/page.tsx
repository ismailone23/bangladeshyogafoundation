import { pageMetadata } from "@/lib/seo";
import Page from "@/components/gallery-page";

export const generateMetadata = pageMetadata({
  en: ["Yoga Gallery", "Photos from open-air yoga sessions, courses and community practice with the Bangladesh Yoga Foundation."],
  bn: ["যোগ গ্যালারি", "বাংলাদেশ যোগ ফাউন্ডেশনের খোলা আকাশের নিচে সেশন, কোর্স ও সবার সঙ্গে অনুশীলনের ছবি।"],
}, "/gallery");

export default function GalleryRoute() {
  return <Page />;
}
