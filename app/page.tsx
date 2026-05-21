import { BlogBrowser } from "@/components/blog-browser";
import { getBlogs, type UpliftBlog } from "@/lib/uplift";
import { site } from "@/lib/site";

export const revalidate = 900;

export default async function HomePage() {
  let blogs: UpliftBlog[] = [];
  let loadError: string | null = null;

  try {
    blogs = await getBlogs({ limit: 100, status: "PUBLISH" });
  } catch (error) {
    console.error(error);
    loadError = "Could not load the latest guides right now. Please check back shortly or contact ASM directly.";
  }

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: site.blogName,
    url: site.blogUrl,
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      telephone: "+16473819030",
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        addressCountry: site.address.country,
      },
      logo: {
        "@type": "ImageObject",
        url: site.logo,
      },
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />

      <section className="hero">
        <div className="hero-media" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-inner">
          <p className="eyebrow">GTA inspection advice</p>
          <h1>ASM Inspection Journal</h1>
          <p className="hero-copy">
            Practical guides for buyers, sellers, landlords, and investors who need clarity before they sign, list,
            maintain, or lease a property.
          </p>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button button-primary" href="#latest-guides">
              Read the guides
            </a>
            <a className="button button-secondary" href={site.url}>
              Book an inspection
            </a>
          </div>
          <dl className="hero-facts" aria-label="ASM trust signals">
            <div>
              <dt>Same day</dt>
              <dd>PDF reports</dd>
            </div>
            <div>
              <dt>Certified</dt>
              <dd>InterNACHI and CCPIA</dd>
            </div>
            <div>
              <dt>Residential</dt>
              <dd>and commercial</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="intro-band" aria-label="Inspection focus">
        <div className="section-inner intro-grid">
          <div>
            <p className="section-kicker">Field-tested guidance</p>
            <h2>Written for decisions that happen fast.</h2>
          </div>
          <p>
            The articles connect inspection findings to real next steps: what to ask your agent, which defects deserve
            urgency, and how moisture, roofing, electrical, HVAC, plumbing, and structure issues affect the deal.
          </p>
        </div>
      </section>

      <section className="latest-section" id="latest-guides">
        <div className="section-inner">
          <BlogBrowser blogs={blogs} loadError={loadError} />
        </div>
      </section>

      <section className="scope-section" id="inspection-scope">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <p className="section-kicker">What ASM inspects</p>
              <h2>Content anchored in real inspection work.</h2>
            </div>
            <a className="text-link" href={site.url}>
              View services
            </a>
          </div>
          <div className="scope-grid">
            <article className="scope-item">
              <img
                src="https://img1.wsimg.com/isteam/getty/1182464673/:/cr=t:5.36%25,l:5.36%25,w:89.29%25,h:89.29%25/rs=w:730,cg:true,m"
                alt="Inspector reviewing a residential property exterior"
                loading="eager"
              />
              <div>
                <h3>Residential systems</h3>
                <p>
                  Roof, attic, exterior, foundation, garage, stairs, decks, walls, ceilings, doors, windows, basement,
                  plumbing, electrical, furnace, water heater, and air conditioning.
                </p>
              </div>
            </article>
            <article className="scope-item">
              <img
                src="https://img1.wsimg.com/isteam/getty/1493545530/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:730,cg:true"
                alt="Commercial building exterior prepared for inspection"
                loading="eager"
              />
              <div>
                <h3>Commercial properties</h3>
                <p>
                  Apartments, condominiums, retail stores, restaurants, offices, warehouses, medical centers, industrial
                  spaces, and mixed-use buildings.
                </p>
              </div>
            </article>
            <article className="scope-item">
              <img
                src="https://res.cloudinary.com/dmboo1nu1/image/upload/v1779243334/ai-images/madoqksjqxihxgoajokm.png"
                alt="Moisture meter checking drywall during an inspection"
                loading="eager"
              />
              <div>
                <h3>Moisture and safety</h3>
                <p>
                  Moisture intrusion is often where bigger problems begin, so the blog puts extra attention on evidence,
                  risk, report photos, and practical next steps.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="service-section" id="service-area">
        <div className="section-inner service-grid">
          <div>
            <p className="section-kicker">Local focus</p>
            <h2>Built around GTA property conditions.</h2>
            <p>ASM serves homeowners, buyers, sellers, agents, and commercial clients across Toronto and the GTA.</p>
          </div>
          <ul className="area-list" aria-label="Service areas">
            {[
              "Toronto",
              "Mississauga",
              "Brampton",
              "Vaughan",
              "Markham",
              "Richmond Hill",
              "Oakville",
              "Milton",
              "Pickering",
              "Ajax",
              "Whitby",
              "Oshawa",
            ].map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cta-band">
        <div className="section-inner cta-inner">
          <div>
            <p className="section-kicker">Need a report quickly?</p>
            <h2>Schedule your certified inspection with ASM.</h2>
          </div>
          <div className="cta-actions">
            <a className="button button-primary" href={site.phoneHref}>
              Call {site.phone}
            </a>
            <a className="button button-secondary" href={site.emailHref}>
              Email ASM
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
