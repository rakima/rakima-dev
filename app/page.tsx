import { FadeIn } from "@/components/fade-in";
import Image from "next/image";
import rkLogo from "@/public/rk-logo.png";

const navigation = ["About", "Projects", "Skills", "Style", "GitHub", "Contact"];

const projects = [
  {
    number: "01",
    title: "compare_tool",
    label: "Desktop / File Comparison",
    description: "ExcelやCSVファイルの差分をGUIで確認し、結果をExcelレポートとして出力するデスクトップツール。セル値・数式・行やシートの追加／削除を比較し、色付けや対象セルへのリンクによって、変更内容を後から追いやすい形で残せます。CSVでは文字コード・区切り文字の自動判定、空行無視、読み込み設定の保存にも対応しています。",
    tech: ["Python", "Tkinter", "openpyxl", "pytest", "Ruff", "mypy", "GitHub Actions", "PyInstaller"],
    links: [["View repository", "https://github.com/rakima/compare_tool"]],
  },
  {
    number: "02",
    title: "Edit JSON Tool",
    label: "Desktop → Web",
    description: "マウス操作を中心に、JSONを直感的に編集するためのツール。同じコンセプトをPython / Tkinterのデスクトップアプリから、Next.jsによるWebアプリへ展開しました。利用環境を広げながら、操作の分かりやすさを保つことを重視しています。",
    tech: ["Python", "Tkinter", "Next.js", "React", "TypeScript"],
    links: [
      ["Web repository", "https://github.com/rakima/edit_json_tool"],
      ["Desktop repository", "https://github.com/rakima/edit_json_tool_desktop"],
    ],
  },
  {
    number: "03",
    title: "Macro Tool",
    label: "GUI Automation",
    description: "画面上の状態を画像から判定し、条件に応じてマウス操作を実行するGUI自動操作ツール。用途に合わせた操作フローを定義し、繰り返し作業を自動実行できるようにしています。",
    tech: ["Python", "Image Recognition", "Automation"],
    links: [["View repository", "https://github.com/rakima/macro_tool"]],
  },
  {
    number: "04",
    title: "Excel Data Validation Tool",
    label: "Private Project",
    description: "複数のExcelファイルをドラッグ＆ドロップで読み込み、社員番号・年月・業務データなどを基準に整合性を確認する業務支援ツール。曖昧だった要件を整理・仕様化し、日々の作業で使えるGUIとして実装しました。",
    tech: ["Python", "GUI", "Data Validation"],
    links: [],
  },
];

const skills = [
  { category: "Main", items: [["Python", "業務ツール、GUIアプリ、自動化、データ解析"], ["Next.js / React", "ブラウザツール、静的Webアプリ"], ["TypeScript", "React / Next.jsアプリ開発"]] },
  { category: "Experience", items: [["Go", "過去のツール開発"], ["JavaScript", "開発経験"], ["Perl CGI", "ネットワーク制限のあるサーバ環境向け業務ツール"], ["Java", "開発経験"], ["Vue.js", "開発経験"]] },
  { category: "Tools", items: [["Git / GitHub", "バージョン管理、コード共有"], ["Docker", "開発環境の構築"], ["VS Code", "日常的な開発環境"]] },
];

const styles = [
  ["01", "Problem First", "技術選定より先に、何が問題なのかを整理します。曖昧な要望をそのまま実装せず、利用者の作業と目的を確認して仕様へ落とし込みます。"],
  ["02", "Simple Tools", "多機能さより、利用者が迷わず使えることを重視します。必要な機能を整理し、シンプルな操作で完結するツールを目指します。"],
  ["03", "AI Assisted Development", "AIを設計・実装・レビューの支援に活用しています。要件整理や仕様決定、実装確認は自分で行い、プロトタイピングと改善のサイクルを速める手段として利用します。"],
];

const ExternalLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" className="arrow-link">{children}<span aria-hidden="true">↗</span></a>
);

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a href="#top" className="logo" aria-label="ページ上部へ">
          <Image src={rkLogo} alt="" priority sizes="40px" />
        </a>
        <nav aria-label="メインナビゲーション">
          <ul>{navigation.map((item) => <li key={item}><a href={`#${item.toLowerCase()}`}>{item}</a></li>)}</ul>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-mark" aria-hidden="true">
            <Image src={rkLogo} alt="" priority sizes="(max-width: 760px) 52vw, 34vw" />
          </div>
          <div className="eyebrow"><span />Software Engineer / Tool Developer</div>
          <h1 id="hero-title">面倒な業務を、<br /><em>シンプルなツール</em>に。</h1>
          <p className="hero-en">Turning complex workflows into simple tools.</p>
          <div className="hero-actions">
            <ExternalLink href="https://github.com/rakima">GitHub</ExternalLink>
            <a href="#projects" className="text-link">View projects <span aria-hidden="true">↓</span></a>
          </div>
          <p className="hero-name">RAKIMA <span>／ SOFTWARE ENGINEER</span></p>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <FadeIn className="section-grid">
            <div><p className="section-number">01 / ABOUT</p><h2 id="about-title">問題を整理し、<br />使える形にする。</h2></div>
            <div className="about-copy">
              <p>Pythonを中心に、業務効率化ツールやデスクトップアプリを開発しています。既存業務の整理、曖昧な要件の仕様化、ツールへの落とし込みを得意としています。</p>
              <p>最近はNext.js、React、TypeScriptを使ったWebツール開発にも取り組んでいます。</p>
              <p>「プログラムを書けること」だけでなく、何が問題なのかを整理し、利用者が実際に使える形にすることを重視しています。</p>
            </div>
          </FadeIn>
        </section>

        <section id="projects" className="section section-dark" aria-labelledby="projects-title">
          <FadeIn>
            <p className="section-number">02 / SELECTED PROJECTS</p>
            <div className="section-heading"><h2 id="projects-title">Projects</h2><p>業務や日常の手間を、具体的なツールへ。</p></div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project" key={project.title}>
                  <span className="project-number">{project.number}</span>
                  <div><p className="project-label">{project.label}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><ul className="tags" aria-label="使用技術">{project.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul></div>
                  <div className="project-links">{project.links.length ? project.links.map(([label, href]) => <ExternalLink key={href} href={href}>{label}</ExternalLink>) : <span>Source code is not public</span>}</div>
                </article>
              ))}
            </div>
          </FadeIn>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-title">
          <FadeIn>
            <p className="section-number">03 / SKILLS</p>
            <div className="section-heading"><h2 id="skills-title">Skills &amp; Experience</h2><p>技術名ではなく、使ってきた目的とともに。</p></div>
            <div className="skills-grid">{skills.map((group) => <div key={group.category} className="skill-group"><h3>{group.category}</h3><dl>{group.items.map(([name, use]) => <div key={name}><dt>{name}</dt><dd>{use}</dd></div>)}</dl></div>)}</div>
          </FadeIn>
        </section>

        <section id="style" className="section style-section" aria-labelledby="style-title">
          <FadeIn>
            <p className="section-number">04 / DEVELOPMENT STYLE</p><h2 id="style-title">How I work</h2>
            <div className="style-list">{styles.map(([number, title, body]) => <article key={title}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
          </FadeIn>
        </section>

        <section id="github" className="github-section" aria-labelledby="github-title">
          <FadeIn>
            <p className="section-number">05 / OPEN SOURCE</p><h2 id="github-title">More Projects<br />on GitHub</h2><p>公開しているコードや、現在取り組んでいるプロジェクトはこちらから確認できます。</p><ExternalLink href="https://github.com/rakima">github.com/rakima</ExternalLink>
          </FadeIn>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <FadeIn>
            <p className="section-number">06 / CONTACT</p><h2 id="contact-title">Let&apos;s talk.</h2><p>仕事の相談やご連絡は、メールからお願いします。</p><a className="mail-link" href="mailto:rakima.work@gmail.com">rakima.work@gmail.com <span aria-hidden="true">↗</span></a>
          </FadeIn>
        </section>
      </main>
      <footer><p>© {new Date().getFullYear()} Rakima</p><a href="#top">Back to top ↑</a></footer>
    </>
  );
}
