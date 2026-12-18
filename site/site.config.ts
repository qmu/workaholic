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
  "https://plggstrap.qmu.co.jp",
  "https://plgg-flow.qmu.co.jp",
  "https://hrns.qmu.co.jp",
  "https://research.qmu.co.jp",
  "https://workaholic.qmu.co.jp",
].filter((site) => site !== self);

export default {
  title: "workaholic",
  copyright: "qmu co.,Inc.",
  footerLink: { text: "qmu.co.jp", link: "https://qmu.co.jp/" },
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
      text: label("はじめに", "Getting started"),
      items: [
        page("/guide/overview", "workaholic とは", "What is workaholic?"),
        page("/guide/install", "導入", "Installation"),
        page("/guide/first-request", "最初の依頼", "Your first request"),
      ],
    },
    {
      text: label("日常の使い方", "Daily use"),
      items: [
        page("/usage/requests", "依頼の出し方と作業の粒度", "Phrasing requests"),
        page("/usage/clarifications", "作業前の質問と範囲の確認", "Questions and scope"),
        page("/usage/merge-check-in", "プルリクエストとマージ", "Pull requests and merging"),
        page("/usage/deploy-check-in", "リリースとデプロイの確認", "Release and deploy check-ins"),
        page("/usage/relay", "他のモデルに作業を任せる", "Handing work to other models"),
      ],
    },
    {
      text: label("リポジトリの中身", "In your repository"),
      items: [
        page("/repository/worktrees", "worktree とブランチ", "Worktrees and branches"),
        page("/repository/change-records", "変更記録とプルリクエスト", "Change records and pull requests"),
      ],
    },
    {
      text: label("チームの準備", "Team setup"),
      items: [
        page("/team/deployments", "デプロイ手順を書く", "Documenting deployments"),
        page("/team/secrets-and-scan-allow", "秘密情報の検査と除外設定", "Secret checks and exemptions"),
        page("/team/policies", "qmu のエンジニアリング・ポリシー", "qmu engineering policies"),
      ],
    },
    {
      text: label("困ったときと一覧", "Help and reference"),
      items: [
        page("/help/approval-reference", "必ず確認を求める操作", "What always needs your yes"),
        page("/help/troubleshooting", "トラブルシューティング", "Troubleshooting"),
        page("/help/faq", "よくある質問", "Frequently asked questions"),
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
  // the public origin: canonical links are absolute and the
  // build writes the sitemap and robots.txt line
  url: "https://workaholic.qmu.co.jp",
};
