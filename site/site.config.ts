const english = process.env.SITE_LOCALE === "en";
const label = (ja: string, en: string) => english ? en : ja;
const page = (link: string, ja: string, en: string) => ({
  text: label(ja, en), link, items: [],
});

const self = "https://workaholic.qmu.co.jp";
const qmuSites = [
  "https://qmu.co.jp",
  "https://plgg.qmu.co.jp",
  "https://plggpress.qmu.co.jp",
  "https://plggmatic.qmu.co.jp",
  "https://plgg-flow.qmu.co.jp",
  "https://hrns.qmu.co.jp",
  "https://research.qmu.co.jp",
  "https://workaholic.qmu.co.jp",
].filter((site) => site !== self);

export default {
  title: "workaholic",
  copyright: "qmu co.,Inc.",
  description: label(
    "コーディングエージェントの勤務マニュアル workaholic の使い方",
    "User guide to workaholic, a work manual for coding agents",
  ),
  base: english ? "/en/" : "/",
  srcExclude: english ? [] : ["/en", "/en/**"],
  slugger: "github",
  nav: [],
  sidebar: [
    {
      text: label("ガイド", "Guide"),
      items: [
        page("/guide/install", "導入", "Installation"),
        page("/guide/how-it-works", "エージェントの働き方", "How the agent works"),
        page("/guide/check-ins", "マージとデプロイの確認", "Merge and deploy check-ins"),
        page("/guide/records", "記録", "Records"),
      ],
    },
  ],
  languages: [
    { label: "日本語", base: "/", prompt: "表示言語を選ぶ", code: "ja" },
    { label: "English", base: "/en/", prompt: "Select language", code: "en" },
  ],
  social: [{ icon: "github", link: "https://github.com/qmu/workaholic" }],
  dev: { allowedHosts: ["localhost"] },
  partners: qmuSites,
  embedders: qmuSites,
};
