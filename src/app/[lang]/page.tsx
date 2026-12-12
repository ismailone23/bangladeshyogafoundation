import { DESCRIPTION, DESCRIPTION_BN, NAME, NAME_BN, pageMetadata } from "@/lib/seo";
import Site from "@/components/site";

export const generateMetadata = pageMetadata({
  en: [`${NAME} | Yoga in Bangladesh`, DESCRIPTION],
  bn: [`${NAME_BN} | ঢাকায় যোগব্যায়াম`, DESCRIPTION_BN],
}, "/");

export default function Home() {
  return <Site />;
}
