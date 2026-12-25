import { getLocale } from "@/lib/locale-server";
import { localizeTree } from "@/lib/localize-tree";
import styles from "./CustomProjects.module.css";

const projects = [
  { title: "Telefonu açan AI resepsiyonist", text: "Arayanı karşılar, sık sorulanları yanıtlar, randevu alır. Gerektiğinde konuyu ekibinize aktarır." },
  { title: "Web sitenizde satış asistanı", text: "Ziyaretçinin sorusunu kendi ürün bilginizle yanıtlar, ihtiyacını öğrenir ve doğru kişiye iletir." },
  { title: "Belge okuyan sistemler", text: "Fatura, sözleşme ya da formdan gereken bilgiyi çıkarır, eksikleri işaretler ve kullandığınız programa yazar." },
  { title: "Ekibinize özel AI uygulaması", text: "Dağınık tabloların yerine geçen bir iç araç. Ekranları, yetkileri ve raporları sizin işinize göre tasarlanır." },
];

/** Custom AI work outside the AI employee package. `compact` fits the services column. */
export function CustomProjects({ compact = false }: { compact?: boolean }) {
  const list = (
    <div className={styles.list}>
      {projects.map((project, index) => (
        <details key={project.title} name={compact ? "services-projects" : "home-projects"} open={index === 0} className={styles.item}>
          <summary>{project.title}<i aria-hidden="true" /></summary>
          <p>{project.text}</p>
        </details>
      ))}
    </div>
  );
  const button = (
    <a data-scramble-hover="" href="/iletisim" className="button w-inline-block"><div className="button-dot"></div><div className="button-text-wrap"><div data-scramble-hover-text="" className="button-text">Projenizi anlatın</div><div className="button-icon w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 20 20" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
<path d="M3.33594 9.16504V10.8317H13.3359V12.4984H15.0026V10.8317H16.6693V9.16504H15.0026V7.49837H13.3359V9.16504H3.33594ZM11.6693 5.83171H13.3359V7.49837H11.6693V5.83171ZM11.6693 5.83171H10.0026V4.16504L11.6693 4.16504V5.83171ZM11.6693 14.165H13.3359V12.4984H11.6693V14.165ZM11.6693 14.165H10.0026V15.8317H11.6693V14.165Z" fill="currentColor"></path>
</svg></div></div><div className="button-bg-hover"></div></a>
  );

  if (compact) {
    return localizeTree(
      <section id="ozel-ai-projeleri" className={styles.compact} aria-labelledby="custom-projects-title">
        <h2 id="custom-projects-title">Özel AI projeleri de geliştiriyoruz</h2>
        <p className={styles.lead}>Her ihtiyaç bir AI çalışanına sığmaz. Şirketinize özel bir AI sistemi gerekiyorsa onu da tasarlar, geliştirir ve kullanıma alırız. Kapsamını ve teklifini ayrıca hazırlarız.</p>
        {list}
        <div className={styles.actions}>{button}<a className={styles.more} href="/hizmetler/ozel-yazilim-gelistirme">Özel projeleri inceleyin</a></div>
      </section>, getLocale());
  }

  return localizeTree(
    <section className="section" aria-labelledby="home-custom-title">
      <div className="padding-global"><div className={`container-base ${styles.home}`}>
        <div className="eyebrow-section"><div className="eyebrow-main"><div className="eyebrow-text">[n.05/09]</div><div className="eyebrow-line small"></div><div className="eyebrow-text">&gt; özel projeler</div></div><div className="eyebrow-line"></div></div>
        <div className={styles.panel}>
          <div className={styles.intro}>
            <h2 id="home-custom-title" className="heading-style-h3">Aklınızdaki başka bir AI sistemi mi? Onu da geliştiririz.</h2>
            <p className={styles.lead}>AI çalışanı iyi bir başlangıçtır ama her ihtiyaç ona sığmaz. Ne istediğinizi anlatın; nasıl kurulacağını birlikte çıkaralım. Kapsamını ve teklifini ayrıca hazırlarız.</p>
            <div className={styles.actions}>{button}<a className={styles.more} href="/hizmetler/ozel-yazilim-gelistirme">Özel projeleri inceleyin</a></div>
          </div>
          {list}
        </div>
      </div></div>
    </section>, getLocale());
}
