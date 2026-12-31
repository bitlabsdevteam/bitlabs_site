import type { Metadata } from "next";
import {
  localizedPath,
  pagePaths,
  type Locale,
  type PageKey,
} from "./editorial-content";
/** Written for search results, so it names the company, place and subject. */
const search: Record<
  Locale,
  Record<PageKey, { title: string; description: string }>
> = {
  en: {
    home: {
      title: "AI Research & Engineering in Tokyo",
      description:
        "BitLabs is an AI R&D and consulting company in Tokyo. We build AI agents, fine-tune language models, and deliver secure enterprise AI applications.",
    },
    services: {
      title: "AI Agents, LLM Fine-tuning & Enterprise AI",
      description:
        "AI agents, enterprise AI, LLM and SLM fine-tuning, custom applications, and secure cloud deployment from BitLabs, an AI consulting company in Tokyo.",
    },
    research: {
      title: "World Models, JEPA & SLM Research",
      description:
        "BitLabs in Tokyo is researching world models and JEPA, alongside small language models, fine-tuning, agent design, and evaluation.",
    },
    about: {
      title: "About Our Tokyo AI R&D Company",
      description:
        "Company profile, mission, and working principles of BitLabs, an AI R&D and consulting company in Shibuya, Tokyo.",
    },
    contact: {
      title: "Discuss Your AI Project",
      description:
        "Tell BitLabs about the workflow, goal, and constraints of your AI project. A rough starting point is enough. Based in Tokyo, Japan.",
    },
    career: {
      title: "AI Engineer & Researcher Jobs in Tokyo",
      description:
        "Join BitLabs in Tokyo as an AI Engineer, AI Researcher, or Forward Deployed Engineer. Research includes world models and JEPA. No visa sponsorship.",
    },
  },
  ja: {
    home: {
      title: "東京のAI研究開発・エンジニアリング",
      description:
        "BitLabsは東京のAI研究開発・コンサルティング企業です。AIエージェントの構築、言語モデルのファインチューニング、安全な企業向けAIアプリケーションの開発を行います。",
    },
    services: {
      title: "AIエージェント・LLM開発・企業向けAI",
      description:
        "AIエージェント、企業向けAI、LLM・SLMのファインチューニング、アプリケーション開発、安全なクラウド導入。東京のAIコンサルティング企業BitLabsのサービスです。",
    },
    research: {
      title: "世界モデル・JEPA・SLMの研究",
      description:
        "東京のBitLabsは、世界モデルとJEPAを研究しています。小型言語モデル、ファインチューニング、エージェント設計、評価にも取り組んでいます。",
    },
    about: {
      title: "会社情報：東京のAI研究開発企業",
      description:
        "東京・渋谷のAI研究開発・コンサルティング企業、BitLabsの会社概要、ミッション、仕事の進め方をご紹介します。",
    },
    contact: {
      title: "AIプロジェクトのご相談",
      description:
        "AIで改善したい業務、目標、制約をBitLabsにお聞かせください。構想の段階からご相談いただけます。東京を拠点に対応しています。",
    },
    career: {
      title: "東京のAIエンジニア・AIリサーチャー採用",
      description:
        "東京のBitLabsで、AIエンジニア、AIリサーチャー、FDEを募集しています。世界モデルとJEPAの研究にも取り組みます。ビザのスポンサーシップはありません。",
    },
  },
};
export function pageMetadata(
  locale: Locale,
  page: PageKey,
  detail?: { title: string; description: string; path: string },
): Metadata {
  const { title: pageTitle, description: pageDescription } =
    search[locale][page];
  const title = detail?.title ?? pageTitle;
  const description = detail?.description ?? pageDescription;
  const path = detail?.path ?? pagePaths[page];
  return {
    metadataBase: new URL("https://bitlabs.site"),
    // The home page sits beside the layout, so its title template never applies.
    title: { absolute: `${title} | BitLabs` },
    description,
    alternates: {
      canonical: localizedPath(locale, path),
      languages: {
        en: localizedPath("en", path),
        ja: localizedPath("ja", path),
        "x-default": path,
      },
    },
    openGraph: {
      title: `${title} | BitLabs`,
      description,
      siteName: "BitLabs",
      locale: locale === "ja" ? "ja_JP" : "en_US",
      alternateLocale: locale === "ja" ? "en_US" : "ja_JP",
      url: localizedPath(locale, path),
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "BitLabs — AI research and engineering, Tokyo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | BitLabs`,
      description,
      images: ["/opengraph-image"],
    },
  };
}
export const baseMetadata: Metadata = {
  metadataBase: new URL("https://bitlabs.site"),
  title: { default: "BitLabs", template: "%s | BitLabs" },
  keywords: [
    "BitLabs",
    "AI consulting",
    "AI R&D",
    "AI agents",
    "LLM fine-tuning",
    "SLM development",
    "enterprise AI",
    "world models",
    "JEPA",
    "Tokyo Japan",
  ],
};
