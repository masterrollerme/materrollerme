import { InsightsPanel } from "@/components/admin/insights-panel";
import { analyticsReport } from "@/lib/analytics";

export const instant = false;

export const metadata = { title: "Analytics" };

export default async function Page() {
  const report = await analyticsReport();

  return (
    <div>
      <header className="admin-page">
        <h1>Analytics</h1>
        <p>Views, impressions, and clicks from the public site, for the last 28 days. Admin pages are not counted.</p>
      </header>
      <InsightsPanel report={report} />
    </div>
  );
}
