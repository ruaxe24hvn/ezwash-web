import HomePageView from "@/components/home/HomePageView";
import { getSiteContent } from "@/lib/content-loader";

export default async function HomePage() {
  const content = await getSiteContent();
  return <HomePageView content={content} />;
}
