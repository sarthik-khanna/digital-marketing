import { SiteFrame } from "@/components/site-chrome";

/** Plans and agreements: the header with the account menu, and the footer. */
export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <SiteFrame>{children}</SiteFrame>;
}
