import type { NextPage } from "next";
import Head from "next/head";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "吉島彰宏",
  alternateName: "Akihiro Yoshishima",
  url: "https://y-associates.net/",
  email: "yoshijima@y-associates.net",
  jobTitle: "代表",
  worksFor: {
    "@type": "Organization",
    name: "Y's Associates",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "上智大学",
    department: "法学部",
  },
  description:
    "スタートアップへの資金調達・マネジメントサポートを創業期から提供。社外役員・シードファンドアドバイザーも務める。",
  sameAs: ["https://note.com/yoshijima"],
};

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>吉島彰宏 | スタートアップ支援・資金調達・Y&apos;s Associates</title>
        <meta
          name="description"
          content="吉島彰宏（Akihiro Yoshishima）のプロフィールサイト。Y's Associates代表。スタートアップへの資金調達・マネジメントサポートを創業期から提供。note、トレタ、Dr.JOYなどの成長に伴走してきました。"
        />
        <meta name="author" content="吉島彰宏" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://y-associates.net/" />

        {/* OGP */}
        <meta property="og:type" content="profile" />
        <meta
          property="og:title"
          content="吉島彰宏 | スタートアップ支援・資金調達・Y's Associates"
        />
        <meta
          property="og:description"
          content="Y's Associates代表。スタートアップへの資金調達・マネジメントサポートを創業期から提供。note、トレタ、Dr.JOYなどの成長に伴走してきました。"
        />
        <meta property="og:url" content="https://y-associates.net/" />
        <meta property="og:locale" content="ja_JP" />
        <meta property="profile:first_name" content="彰宏" />
        <meta property="profile:last_name" content="吉島" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary" />
        <meta
          name="twitter:title"
          content="吉島彰宏 | スタートアップ支援・資金調達・Y's Associates"
        />
        <meta
          name="twitter:description"
          content="Y's Associates代表。スタートアップへの資金調達・マネジメントサポートを創業期から提供。"
        />

        {/* JSON-LD 構造化データ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <div className="page">
        <header>
          <h1 className="name-ja">吉島彰宏</h1>
          <p className="name-en">Akihiro Yoshishima</p>
        </header>

        {/* 業務 */}
        <div className="section">
          <p className="section-label">業務</p>
          <p className="gyomu-text">
            スタートアップに創業期から帯同し、資金調達および調達資金のマネジメントサポートを通じて、長期的な会社成長の実現を志してきました。
          </p>
          <p className="gyomu-text">
            また、社外役員やシードファンドのアドバイザーも務めてきました。
          </p>
          <p className="gyomu-text">これらを通じて、上場や会社売却も経験してきました。</p>
        </div>

        {/* 経歴 */}
        <div className="section">
          <p className="section-label">経歴</p>
          <ul className="career-list">
            <li className="career-item">
              10年以上ベンチャーキャピタル（VC）の業務に従事した後、2009年にY&apos;s
              Associatesを設立。以来、スタートアップのサポートを行っています。
              <br />
              上智大学法学部卒業。
            </li>
          </ul>
        </div>

        {/* これまで関わってきた主なスタートアップ */}
        <div className="section">
          <p className="section-label">これまで関わってきた主なスタートアップ</p>
          <div className="companies">
            <a
              href="https://note.jp/"
              target="_blank"
              rel="noopener noreferrer"
              className="company-tag"
            >
              note
            </a>
            <a
              href="https://corp.toreta.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="company-tag"
            >
              トレタ
            </a>
            <a
              href="https://drjoy.co.jp/"
              target="_blank"
              rel="noopener noreferrer"
              className="company-tag"
            >
              Dr.JOY
            </a>
            <a
              href="https://jarmec.co.jp/"
              target="_blank"
              rel="noopener noreferrer"
              className="company-tag"
            >
              日本動物高度医療センター
            </a>
            <a
              href="https://wonderpla.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="company-tag"
            >
              ワンダープラネット
            </a>
          </div>
        </div>

        {/* 特徴 */}
        <div className="section">
          <p className="section-label">特徴</p>
          <ul className="features-list">
            <li className="features-item">
              note、トレタ、Dr.JOYでは、創業期から資金調達および調達資金のマネジメント実務に携わり、10年以上にわたり企業の成長に伴走してきました。
            </li>
            <li className="features-item">
              日本動物高度医療センター、ワンダープラネットでは、社外取締役・社外監査役として、客観的な立場から経営に関与してきました。
            </li>
            <li className="features-item">
              現在は、金融機関が運営するシードファンドのアドバイザリー業務も担っています。
            </li>
            <li className="features-item">
              実務、社外役員、投資家という3つの立場からスタートアップに関わってきました。関わり方は異なっても、志はひとつです。関わる企業の成長と発展を通じて、長期的な企業価値の向上に貢献することを使命としています。
            </li>
          </ul>
        </div>

        {/* 連絡先 */}
        <div className="section">
          <p className="section-label">連絡先</p>
          <div className="contact-list">
            <div className="contact-row">
              <span className="contact-key">E-mail</span>
              <a href="mailto:yoshijima@y-associates.net" className="email-link">
                yoshijima@y-associates.net
              </a>
            </div>
            <div className="contact-row">
              <span className="contact-key">note</span>
              <a
                href="https://note.com/yoshijima"
                target="_blank"
                rel="noopener noreferrer"
                className="email-link"
              >
                https://note.com/yoshijima
              </a>
            </div>
          </div>
        </div>

        <footer>
          <p className="footer-copy">© 2026 Akihiro Yoshishima</p>
        </footer>
      </div>
    </>
  );
};

export default Home;
