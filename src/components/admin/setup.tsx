export function Setup() {
  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <h1>Add the admin login</h1>
        <p className="admin-muted mt-2">
          There is no public sign-up. Put these two lines in <code>.env.local</code>, then restart the site.
        </p>
        <pre className="admin-card mt-4 overflow-x-auto text-sm leading-6">
          {`ADMIN_EMAIL=you@email.com
ADMIN_PASSWORD=a-long-password`}
        </pre>
      </div>
    </div>
  );
}
