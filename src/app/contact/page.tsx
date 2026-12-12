import { Contact } from "@/components/sections/Contact";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Send a message about a website for your therapy practice, or book a 15-minute call. Grant reads every message and replies the same day.",
  path: "/contact",
});

export default function ContactPage() {
  return <Contact as="h1" />;
}
