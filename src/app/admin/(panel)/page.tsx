import Link from "next/link";
import { analyticsReport } from "@/lib/analytics";
import { catalog } from "@/lib/content";
import { readInquiries } from "@/lib/inquiries";
import { allPosts } from "@/lib/posts";

export const instant = false;

export const metadata = { title: "Overview" };

export default async function Page() {
  const [posts, products, analytics, inquiries] = await Promise.all([allPosts(), catalog(), analyticsReport(), readInquiries()]);
  const published = posts.filter((post) => post.published).length;
  const drafts = posts.length - published;

  return (
    <div>
      <header className="admin-page">
        <h1>Overview</h1>
        <p>Published posts and the product pages you can edit.</p>
      </header>
      <div className="admin-kpis">
        <Link href="/admin/posts" className="admin-kpi">
          <span>Published posts</span>
          <strong>{published}</strong>
          <span>{drafts} drafts in the editor</span>
        </Link>
        <Link href="/admin/products" className="admin-kpi">
          <span>Product pages</span>
          <strong>{products.length}</strong>
          <span>Photographs, titles, and summaries</span>
        </Link>
        <Link href="/admin/enquiries" className="admin-kpi">
          <span>Enquiries</span>
          <strong>{inquiries.length}</strong>
          <span>Contact form, for the company email</span>
        </Link>
        <Link href="/admin/analytics" className="admin-kpi">
          <span>Page views</span>
          <strong>{analytics.totals.views}</strong>
          <span>
            Last 28 days · {analytics.totals.impressions} impressions · {analytics.totals.clicks} clicks
          </span>
        </Link>
      </div>
    </div>
  );
}
