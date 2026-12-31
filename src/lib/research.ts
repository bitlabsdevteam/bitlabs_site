import type { Locale } from "./editorial-content";
export type ResearchEntry = {
  slug: string;
  status: "published" | "draft";
  kind: "illustration" | "finding";
  date: string;
  author: string;
  content: Record<
    Locale,
    {
      title: string;
      summary: string;
      question: string;
      method: string;
      findings: string[];
      limitations: string;
      relevance: string;
      artifacts: { label: string; href: string }[];
    }
  >;
};
export const researchEntries: ResearchEntry[] = [
  {
    slug: "bounded-agent-workflow",
    status: "published",
    kind: "illustration",
    date: "2026-10-04",
    author: "BitLabs",
    content: {
      en: {
        title: "An agent workflow with a human decision point",
        summary:
          "A fictional purchase request shows how an AI agent can prepare the work while a person keeps the final decision.",
        question:
          "How can an assistant prepare a purchase request without being able to place the order?",
        method:
          "We built a small scripted demo around one fictional request. It uses made-up data, calls no AI model, and connects to no business system. Try approving or rejecting it.",
        findings: [
          "Being within budget does not give the agent permission to order.",
          "The draft can point to the policy behind it, so the reviewer can check it.",
          "Rejecting stops the process. Approving shows a simulated handoff; no order is placed.",
        ],
        limitations:
          "The demo explains a design; it does not measure accuracy, speed, or security. A production system also needs server-side authorization, identity checks, protection against duplicate orders, audit logs, and adversarial testing.",
        relevance:
          "Separating the recommendation from the action keeps responsibility clear. Before deployment, we would test missing evidence, out-of-policy requests, unauthorized tools, rejections, and duplicate approvals.",
        artifacts: [
          {
            label: "Download the example (JSON)",
            href: "/examples/bounded-agent-workflow.json",
          },
        ],
      },
      ja: {
        title: "人の判断を組み込んだエージェントワークフロー",
        summary:
          "架空の購入依頼を例に、AIエージェントが準備を進め、最終判断は人が行う仕組みを示します。",
        question:
          "発注の権限を与えずに、アシスタントが購入依頼を準備するにはどうすればよいでしょうか。",
        method:
          "架空の依頼を一つ使い、決められた手順で動く小さなデモを作りました。データはすべて架空で、AIモデルの呼び出しや業務システムへの接続は行いません。承認と却下をお試しください。",
        findings: [
          "予算内であっても、エージェントに発注の権限は与えられません。",
          "下書きは根拠となる規程を示せるため、確認する人が検証できます。",
          "却下すると処理は止まります。承認すると引き継ぎの例を表示しますが、発注は行いません。",
        ],
        limitations:
          "設計を説明するためのデモであり、精度、速度、安全性は測定していません。本番環境では、サーバー側の認可、本人確認、二重発注の防止、監査ログ、攻撃を想定したテストも必要です。",
        relevance:
          "提案と実行を分けることで、責任の所在が明確になります。導入前には、根拠の欠落、規程外の依頼、未許可のツール、却下、重複した承認を検証します。",
        artifacts: [
          {
            label: "この例をダウンロード（JSON・英語）",
            href: "/examples/bounded-agent-workflow.json",
          },
        ],
      },
    },
  },
];
export const publishedResearch = researchEntries.filter(
  (entry) => entry.status === "published",
);
