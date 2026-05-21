import Link from "next/link";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#latest-guides">
        Skip to articles
      </a>
      <div className="promo" role="banner">
        <span>Get 20% off this month when you try our services.</span>
        <a href={site.phoneHref}>Call or text {site.phone}</a>
      </div>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Primary navigation">
          <a className="brand-mark" href={site.url} aria-label={`${site.name} home`}>
            <img src={site.logo} alt="" width="80" height="72" />
            <span>{site.name}</span>
          </a>
          <div className="nav-links">
            <Link href="/#latest-guides">Articles</Link>
            <Link href="/#inspection-scope">Scope</Link>
            <Link href="/#service-area">GTA Areas</Link>
            <a className="nav-cta" href={site.phoneHref}>
              Schedule
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-inner footer-grid">
        <div>
          <a className="footer-brand" href={site.url}>
            {site.name}
          </a>
          <p>Certified residential and commercial inspections for Toronto and the GTA.</p>
        </div>
        <address>
          {site.address.street}
          <br />
          {site.address.city}, {site.address.region}
          <br />
          <a href={site.phoneHref}>{site.phone}</a>
          <br />
          <a href={site.emailHref}>{site.email}</a>
        </address>
      </div>
    </footer>
  );
}
