// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { getData } from "@/lib/data";
import CalendarGrid from "./CalendarGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "PnL Calendar",
  description:
    "PnL calendar view for all tracked Solana KOL wallets.",
  path: "/calendar",
});

export default async function CalendarPage() {
  const data = await getData();
  return <CalendarGrid data={data} />;
}
