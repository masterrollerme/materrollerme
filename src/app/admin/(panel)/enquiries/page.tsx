import { readInquiries } from "@/lib/inquiries";
import { inquiryInbox, mailboxReady } from "@/lib/mail";

export const instant = false;

export const metadata = { title: "Enquiries" };

export default async function Page() {
  const inquiries = await readInquiries();
  const ready = mailboxReady();
  const inbox = inquiryInbox();

  return (
    <div>
      <header className="admin-page">
        <h1>Enquiries</h1>
        <p>
          {ready
            ? `New enquiries are emailed to ${inbox} and kept here.`
            : `The company mailbox is not connected yet. Enquiries are kept here and will be emailed to ${inbox} once the mailbox details are added.`}
        </p>
      </header>
      {inquiries.length === 0 ? (
        <div className="admin-card">
          <p className="admin-muted">No enquiries yet. A message from the contact form will appear here.</p>
        </div>
      ) : (
        <ul className="admin-list">
          {inquiries.map((inquiry) => (
            <li key={inquiry.id} className="admin-row is-top">
              <div className="min-w-0">
                <strong>{inquiry.name}</strong>
                <small>
                  {new Date(inquiry.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
                  {inquiry.company ? ` · ${inquiry.company}` : ""}
                  {inquiry.product ? ` · ${inquiry.product}` : ""}
                </small>
                <p className="mt-2 text-sm leading-6">{inquiry.message}</p>
                <p className="mt-2 text-xs text-muted">
                  {inquiry.phone}
                  {inquiry.email ? ` · ${inquiry.email}` : ""}
                </p>
              </div>
              <span className={`admin-badge ${inquiry.emailed ? "is-live" : ""}`}>{inquiry.emailed ? "Emailed" : "Saved"}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
