import Image from "next/image";
import Link from "next/link";
import { editorial, localizedPath, type Locale } from "@/lib/editorial-content";
import { aboutContent, careerContent } from "@/lib/site-content";
import { publishedResearch, type ResearchEntry } from "@/lib/research";
import { SystemDiagram } from "./system-diagram";
import { Phrased } from "./phrased";
import { WorkflowDemo } from "./workflow-demo";
import { ContactForm } from "./contact-form";
import { ApplicationForm } from "./application-form";
import { IntroVideo } from "./intro-video";
export function Arrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}
function Action({ locale }: { locale: Locale }) {
  return (
    <Link className="button-primary" href={localizedPath(locale, "/contact")}>
      {editorial[locale].cta}
      <Arrow />
    </Link>
  );
}
/** Product artwork; decorative, the title beside it carries the meaning. */
function Plate({ id, sizes }: { id: string; sizes: string }) {
  return (
    <Image
      src={`/images/ink/${id.replace(/^p-/, "")}.webp`}
      alt=""
      width={720}
      height={960}
      sizes={sizes}
    />
  );
}
function Closing({ locale }: { locale: Locale }) {
  const c = editorial[locale];
  return (
    <section className="ink-band closing">
      <h2>
        <Phrased>{c.closingTitle}</Phrased>
      </h2>
      <div>
        <p>{c.closingBody}</p>
        <Action locale={locale} />
      </div>
    </section>
  );
}
function PageHeading({ title, body }: { title: string; body: string }) {
  return (
    <header className="page-heading">
      <h1>
        <Phrased>{title}</Phrased>
      </h1>
      <p className="lead">{body}</p>
    </header>
  );
}
function ResearchLink({ locale }: { locale: Locale }) {
  const c = editorial[locale],
    entry = publishedResearch[0],
    e = entry.content[locale];
  return (
    <article className="research-feature">
      <div className="feature-meta">
        <span className="status-label">
          {locale === "en"
            ? "Illustrative workflow · Synthetic data"
            : "説明用ワークフロー · 合成データ"}
        </span>
        <span>
          {entry.author} · <time dateTime={entry.date}>{entry.date}</time>
        </span>
      </div>
      <h3>
        <Link href={localizedPath(locale, `/research/${entry.slug}`)}>
          {e.title}
          <Arrow />
        </Link>
      </h3>
      <p>{e.summary}</p>
      <Link
        className="text-link"
        href={localizedPath(locale, `/research/${entry.slug}`)}
      >
        {c.readExample}
        <Arrow />
      </Link>
    </article>
  );
}
export function HomePage({ locale }: { locale: Locale }) {
  const c = editorial[locale],
    ja = locale === "ja";
  return (
    <>
      <section id="hero" className="hero">
        <div className="hero-copy">
          <h1>
            {c.headline[0]}
            <br />
            {c.headline[1]}
          </h1>
          <p className="lead">{c.intro}</p>
          <div className="actions">
            <Action locale={locale} />
            <a href="#capabilities" className="text-link">
              {c.explore}
            </a>
            <IntroVideo locale={locale} />
          </div>
        </div>
        <div className="hero-stage">
          <Image
            className="hero-cloth"
            src="/images/ink/cloth.webp"
            alt={
              ja
                ? "左から右へ、墨で染める回数を重ねるごとに濃くなる5枚の布"
                : "Five hanging lengths of cloth, each dipped in ink once more than the last"
            }
            width={1800}
            height={1700}
            sizes="(max-width: 700px) 100vw, 61vw"
            preload
          />
        </div>
      </section>
      <section id="capabilities" className="section">
        <div className="section-intro">
          <h2>
            <Phrased>{c.productsTitle}</Phrased>
          </h2>
          <p>{c.productsIntro}</p>
        </div>
        <div className="product-strip">
          {c.products.map((p) => (
            <Link
              key={p.id}
              href={`${localizedPath(locale, "/services")}#${p.id}`}
            >
              <Plate id={p.id} sizes="(max-width: 900px) 120px, 240px" />
              <div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </Link>
          ))}
        </div>
        <Link
          className="text-link section-link"
          href={localizedPath(locale, "/services")}
        >
          {c.allServices}
          <Arrow />
        </Link>
      </section>
      <section className="section needs-section">
        <h2>
          <Phrased>{c.needsTitle}</Phrased>
        </h2>
        <div className="needs-list">
          {c.needs.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="ink-band section security-section">
        <div className="section-intro">
          <h2>
            <Phrased>{c.securityTitle}</Phrased>
          </h2>
          <p>{c.securityIntro}</p>
        </div>
        <SystemDiagram locale={locale} />
        <div className="security-list">
          {c.security.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
        <Link
          id="demonstrations"
          className="text-link section-link"
          href={localizedPath(locale, `/research/${publishedResearch[0].slug}`)}
        >
          {c.tryExample}
          <Arrow />
        </Link>
      </section>
      <section className="section delivery-section">
        <h2>
          <Phrased>{c.deliveryTitle}</Phrased>
        </h2>
        <ol className="delivery-list">
          {c.delivery.map((item, i) => (
            <li key={item.title}>
              <span className="step-index">{i + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="section research-company">
        <div>
          <h2>
            <Phrased>{c.researchTitle}</Phrased>
          </h2>
          <p>{c.researchIntro}</p>
          <Link className="text-link" href={localizedPath(locale, "/research")}>
            {c.nav[1]}
            <Arrow />
          </Link>
        </div>
        <div>
          <h2>
            <Phrased>
              {ja ? "東京から、共に作る。" : "Built together. Based in Tokyo."}
            </Phrased>
          </h2>
          <p>{c.aboutIntro}</p>
          <Link className="text-link" href={localizedPath(locale, "/about")}>
            {ja ? "BitLabsについて" : "Meet BitLabs"}
            <Arrow />
          </Link>
        </div>
      </section>
      <Closing locale={locale} />
    </>
  );
}
export function ServicesPage({ locale }: { locale: Locale }) {
  const c = editorial[locale];
  return (
    <>
      <PageHeading title={c.servicesTitle} body={c.servicesIntro} />
      <nav
        className="service-index"
        aria-label={locale === "en" ? "Service index" : "サービス一覧"}
      >
        {c.services.map((s) => (
          <a key={s.id} href={`#${s.id}`}>
            {s.title}
            <Arrow />
          </a>
        ))}
      </nav>
      <div className="services-list">
        {c.services.map((s) => {
          const products = c.products.filter((p) => p.serviceId === s.id);
          return (
            <section id={s.id} className="service-detail" key={s.id}>
              <div className="service-copy">
                <h2>
                  <Phrased>{s.title}</Phrased>
                </h2>
                <p className="service-problem">{s.body}</p>
                <dl>
                  <dt>{c.getsLabel}</dt>
                  <dd>{s.gets}</dd>
                  <dt>{c.checkLabel}</dt>
                  <dd>{s.check}</dd>
                </dl>
              </div>
              <div className="service-work" data-products={products.length}>
                {products.length === 0 ? (
                  <Image
                    src={`/images/ink/${s.id}.webp`}
                    alt=""
                    width={1200}
                    height={780}
                    sizes="(max-width: 700px) 100vw, 640px"
                  />
                ) : (
                  products.map((p) => (
                    <article id={p.id} className="service-product" key={p.id}>
                      <Plate id={p.id} sizes="(max-width: 700px) 50vw, 310px" />
                      <div>
                        <h3>{p.title}</h3>
                        <p>{p.body}</p>
                      </div>
                    </article>
                  ))
                )}
              </div>
              <details className="service-technical">
                <summary>{c.detailsLabel}</summary>
                <div className="technical-columns">
                  {[{ ...s, stages: [] as string[] }, ...products].map((t) => (
                    <section key={t.id}>
                      <h3>{t.title}</h3>
                      <dl>
                        {t.stages.length > 0 ? (
                          <>
                            <dt>{c.stagesLabel}</dt>
                            <dd>{t.stages.join(" → ")}</dd>
                          </>
                        ) : null}
                        <dt>{c.deliverLabel}</dt>
                        <dd>{t.deliver}</dd>
                        <dt>{c.evaluateLabel}</dt>
                        <dd>{t.evaluate}</dd>
                      </dl>
                    </section>
                  ))}
                </div>
              </details>
            </section>
          );
        })}
      </div>
      <Closing locale={locale} />
    </>
  );
}
export function ResearchPage({ locale }: { locale: Locale }) {
  const c = editorial[locale],
    ja = locale === "ja";
  return (
    <>
      <PageHeading title={c.researchTitle} body={c.researchIntro} />
      <section id="current-research" className="section current-research">
        <div>
          <h2>
            <Phrased>{c.currentResearch.title}</Phrased>
          </h2>
          <p>{c.currentResearch.body}</p>
          <p className="research-invite">{c.currentResearch.invite}</p>
          <Link
            className="button-primary"
            href={`${localizedPath(locale, "/career")}#apply`}
          >
            {c.currentResearch.action}
            <Arrow />
          </Link>
        </div>
        <Image
          src="/images/ink/world-models.webp"
          alt=""
          width={1200}
          height={780}
          sizes="(max-width: 700px) 100vw, 640px"
        />
      </section>
      <section className="section">
        <div className="section-intro">
          <h2>
            <Phrased>{ja ? "研究の方向性" : "Research directions"}</Phrased>
          </h2>
          <p>{c.researchNote}</p>
        </div>
        <div className="research-tracks">
          {c.tracks.map((t) => (
            <article key={t.title}>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="section-intro">
          <h2>
            <Phrased>
              {ja
                ? "公開デモと技術資料"
                : "Demonstrations & technical artifacts"}
            </Phrased>
          </h2>
          <p>
            {ja
              ? "現在公開しているのは、設計の考え方を示す説明用の資料です。実測による研究成果はまだ掲載していません。"
              : "Our first public artifact explains a design approach. No empirical research findings are published here yet."}
          </p>
        </div>
        <ResearchLink locale={locale} />
      </section>
      <Closing locale={locale} />
    </>
  );
}
export function ResearchDetail({
  locale,
  entry,
}: {
  locale: Locale;
  entry: ResearchEntry;
}) {
  const e = entry.content[locale],
    ja = locale === "ja";
  return (
    <article className="research-article">
      <Link
        className="text-link back-link"
        href={localizedPath(locale, "/research")}
      >
        {ja ? "研究一覧へ" : "All research"}
        <Arrow />
      </Link>
      <PageHeading title={e.title} body={e.summary} />
      <div className="article-meta">
        <span className="status-label">
          {ja ? "説明用 · 合成データ" : "Illustration · Synthetic data"}
        </span>
        <span>
          {entry.author} · <time dateTime={entry.date}>{entry.date}</time>
        </span>
      </div>
      <div className="article-prose">
        <section>
          <h2>
            <Phrased>{ja ? "問い" : "The question"}</Phrased>
          </h2>
          <p>{e.question}</p>
        </section>
        <section>
          <h2>
            <Phrased>
              {ja ? "構築したものと条件" : "What we built & the conditions"}
            </Phrased>
          </h2>
          <p>{e.method}</p>
        </section>
      </div>
      <WorkflowDemo locale={locale} />
      <div className="article-prose">
        <section>
          <h2>
            <Phrased>
              {ja
                ? "この例から読み取れること"
                : "Observations from the example"}
            </Phrased>
          </h2>
          <ul>
            {e.findings.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>
            <Phrased>{ja ? "限界" : "Limitations"}</Phrased>
          </h2>
          <p>{e.limitations}</p>
        </section>
        <section>
          <h2>
            <Phrased>
              {ja ? "業務への意味と評価" : "Business relevance & evaluation"}
            </Phrased>
          </h2>
          <p>{e.relevance}</p>
        </section>
        <section>
          <h2>
            <Phrased>{ja ? "公開資料" : "Inspect the artifact"}</Phrased>
          </h2>
          {e.artifacts.map((a) => (
            <a key={a.href} href={a.href} download className="text-link">
              {a.label}
              <Arrow />
            </a>
          ))}
        </section>
      </div>
      <Closing locale={locale} />
    </article>
  );
}
export function AboutPage({ locale }: { locale: Locale }) {
  const c = editorial[locale],
    p = aboutContent[locale],
    ja = locale === "ja";
  const rows = [
    [p.companyNameLabel, p.companyName],
    [p.ceoLabel, p.ceo],
    [p.establishedLabel, p.established],
    [p.addressLabel, p.address],
    [p.capitalLabel, p.capital],
    [ja ? "取引銀行" : "Banks", p.banks.join(" / ")],
  ];
  return (
    <>
      <PageHeading title={c.aboutTitle} body={c.aboutIntro} />
      <section className="section mission-section">
        <h2>
          <Phrased>{ja ? "私たちのミッション" : "Our mission"}</Phrased>
        </h2>
        <p>{c.mission}</p>
      </section>
      <section className="section">
        <div className="section-intro">
          <h2>
            <Phrased>
              {ja
                ? "研究と実装をつなぐ専門性"
                : "Expertise across research and delivery"}
            </Phrased>
          </h2>
          <p>
            {ja
              ? "モデルの事前学習・ファインチューニング、SLM開発、プロンプト・コンテキスト・ハーネス設計、Reactアプリケーション、クラウド基盤を横断して取り組みます。個別の技術より、課題に合った組み合わせを重視します。"
              : "Our team works across model pre-training and adaptation, SLM development, prompt, context and harness engineering, React applications, and cloud infrastructure. We choose the combination that fits the problem."}
          </p>
        </div>
        <div className="needs-list">
          {c.principles.map((p) => (
            <article key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section company-section">
        <h2>
          <Phrased>{ja ? "会社概要" : "Company information"}</Phrased>
        </h2>
        <dl>
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section id="contact-form" className="legacy-contact section">
        <h2>
          <Phrased>
            {ja
              ? "プロジェクトについて相談する"
              : "Start a project conversation"}
          </Phrased>
        </h2>
        <p>{c.contactIntro}</p>
        <Action locale={locale} />
        <a className="text-link" href="mailto:david@bitlabs.site">
          david@bitlabs.site
          <Arrow />
        </a>
      </section>
    </>
  );
}
export function ContactPage({ locale }: { locale: Locale }) {
  const c = editorial[locale];
  return (
    <>
      <PageHeading title={c.contactTitle} body={c.contactIntro} />
      <div className="contact-layout">
        <aside>
          <h2>
            <Phrased>{c.nextTitle}</Phrased>
          </h2>
          <p>{c.nextBody}</p>
          <h3>{locale === "en" ? "Prefer email?" : "メールでのご相談"}</h3>
          <a className="text-link" href="mailto:david@bitlabs.site">
            david@bitlabs.site
            <Arrow />
          </a>
          <p className="privacy-note">{c.privacy}</p>
        </aside>
        <section
          id="contact-form"
          aria-label={
            locale === "en" ? "Project inquiry" : "プロジェクトのお問い合わせ"
          }
        >
          <ContactForm />
        </section>
      </div>
    </>
  );
}
export function CareerPage({ locale }: { locale: Locale }) {
  const c = careerContent[locale],
    ja = locale === "ja";
  return (
    <>
      <PageHeading
        title={
          ja
            ? "AIを研究し、使える形にする仲間へ。"
            : "Research AI. Build things people can use."
        }
        body={
          ja
            ? "現在、世界モデルとJEPAを研究しています。東京のBitLabsでは、モデル開発、エージェント、クライアント導入に取り組むAIエンジニア、AIリサーチャー、フォワードデプロイドエンジニアを募集しています。"
            : "We are currently researching world models and JEPA. BitLabs is looking for AI Engineers, AI Researchers, and Forward Deployed Engineers to work on models, agents, and client deployments in Tokyo."
        }
      />
      <aside className="visa-notice" role="note">
        <strong>{c.visaTitle}</strong>
        <p>{c.visaBody}</p>
      </aside>
      <section className="section">
        <h2>
          <Phrased>
            {ja
              ? "研究と開発を一つのチームで"
              : "Research and engineering in one team"}
          </Phrased>
        </h2>
        <div className="research-tracks">
          {c.roles.map((role) => (
            <article key={role.title}>
              <span className="status-label">
                {role.type} · {role.location}
              </span>
              <h3>{role.title}</h3>
              <p>{role.summary}</p>
              <ul>
                {role.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="text-link" href="#apply">
                {ja ? "応募する" : "Apply"}
                <Arrow />
              </a>
            </article>
          ))}
        </div>
      </section>
      <section id="apply" className="section contact-layout">
        <div>
          <h2>
            <Phrased>
              {ja
                ? "これまでの取り組みを教えてください"
                : "Tell us about your work"}
            </Phrased>
          </h2>
          <p>
            {ja
              ? "経歴、作ったもの、研究テーマ、関心のある職種をお知らせください。履歴書の添付は任意です。"
              : "Share your background, what you have built or researched, and the role that interests you. A resume is optional."}
          </p>
          <p className="research-invite">
            {ja
              ? "世界モデルやJEPAに関心のある方は、「AIリサーチャー」を選び、履歴書・職務経歴書を添付してください。"
              : "Interested in world models or JEPA? Choose AI Researcher and attach your CV."}
          </p>
          <a className="text-link" href="mailto:david@bitlabs.site">
            david@bitlabs.site
            <Arrow />
          </a>
        </div>
        <ApplicationForm />
      </section>
    </>
  );
}
