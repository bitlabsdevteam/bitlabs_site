export type Locale = "en" | "ja";
export type PageKey =
  | "home"
  | "services"
  | "research"
  | "about"
  | "contact"
  | "career";
export const pagePaths: Record<PageKey, string> = {
  home: "/",
  services: "/services",
  research: "/research",
  about: "/about",
  contact: "/contact",
  career: "/career",
};
export function localizedPath(locale: Locale, path = "/") {
  return locale === "ja" ? `/ja${path === "/" ? "" : path}` : path;
}
type Item = { title: string; body: string };
/** `deliver` and `evaluate` are the long technical versions, shown on request. */
type Technical = { deliver: string; evaluate: string };
type Service = Item & Technical & { id: string; gets: string; check: string };
type Product = Item &
  Technical & { id: string; stages: string[]; serviceId: string };
type Copy = {
  nav: [string, string, string, string];
  cta: string;
  explore: string;
  introVideo: { label: string; duration: string; close: string; title: string };
  showreel: {
    eyebrow: string;
    title: string;
    play: string;
    pause: string;
    soundOn: string;
    soundOff: string;
    replay: string;
  };
  allServices: string;
  readExample: string;
  tryExample: string;
  headline: [string, string];
  intro: string;
  needsTitle: string;
  needs: Item[];
  deliveryTitle: string;
  delivery: Item[];
  securityTitle: string;
  securityIntro: string;
  security: Item[];
  researchTitle: string;
  researchIntro: string;
  researchNote: string;
  currentResearch: Item & { invite: string; action: string };
  tracks: Item[];
  aboutTitle: string;
  aboutIntro: string;
  mission: string;
  principles: Item[];
  contactTitle: string;
  contactIntro: string;
  nextTitle: string;
  nextBody: string;
  privacy: string;
  servicesTitle: string;
  servicesIntro: string;
  productsTitle: string;
  productsIntro: string;
  stagesLabel: string;
  products: Product[];
  services: Service[];
  deliverLabel: string;
  getsLabel: string;
  checkLabel: string;
  detailsLabel: string;
  evaluateLabel: string;
  closingTitle: string;
  closingBody: string;
  footer: string;
  diagram: {
    title: string;
    input: string;
    context: string;
    model: string;
    tools: string;
    review: string;
    output: string;
    rail: string;
    caption: string;
  };
};
export const editorial: Record<Locale, Copy> = {
  en: {
    nav: ["Services", "Research", "About", "Discuss your project"],
    cta: "Discuss your project",
    explore: "Explore our work",
    introVideo: {
      label: "Watch the intro",
      duration: "3:20",
      close: "Close video",
      title: "BitLabs introduction video",
    },
    showreel: {
      eyebrow: "Showreel · 0:21",
      title: "BitLabs in motion",
      play: "Play showreel",
      pause: "Pause showreel",
      soundOn: "Turn sound on",
      soundOff: "Mute",
      replay: "Replay",
    },
    allServices: "Explore services",
    readExample: "Read the annotated workflow",
    tryExample: "Try an example with synthetic data",
    headline: ["Research depth.", "AI that works in your business."],
    intro:
      "BitLabs builds AI agents, adapts language models, and delivers secure applications around your workflows, data, and operating requirements.",
    needsTitle: "Start with the work you need to improve.",
    needs: [
      {
        title: "Automate complex workflows",
        body: "Connect knowledge, tools, and human decisions to cut repetitive handoffs.",
      },
      {
        title: "Improve model quality or efficiency",
        body: "Find out whether better context, fine-tuning, or a smaller model fits.",
      },
      {
        title: "Bring a prototype into production",
        body: "Turn an experiment into an application with clear criteria and an operating plan.",
      },
    ],
    deliveryTitle: "Agree on what good looks like. Then build toward it.",
    delivery: [
      {
        title: "Understand the workflow",
        body: "Map the users, data, and decisions that need human judgment.",
      },
      {
        title: "Establish evaluation criteria",
        body: "Agree on quality, speed, cost, and failure cases.",
      },
      {
        title: "Build and test",
        body: "Improve the system against those criteria.",
      },
      {
        title: "Deploy and hand over",
        body: "Document it, test recovery, and prepare your team to run it.",
      },
    ],
    securityTitle: "Security is part of the system design.",
    securityIntro:
      "We design controls around your data and risk. Depending on your requirements, systems can run on AWS, Azure, or private infrastructure.",
    security: [
      {
        title: "Data boundaries",
        body: "What a model can see, where data can travel, and what is kept.",
      },
      {
        title: "Tool permissions",
        body: "Limited credentials and allowed actions only, with approval for consequential changes.",
      },
      {
        title: "Monitoring & recovery",
        body: "Tracing, incident handling, rollback, and safe failure.",
      },
    ],
    researchTitle: "Research that informs engineering decisions.",
    researchIntro:
      "We are currently researching world models and JEPA, alongside smaller models, model adaptation, agent design, and reliability.",
    currentResearch: {
      title: "Now researching: world models and JEPA",
      body: "A world model learns how an environment behaves, so a system can predict what may happen before it acts. We are studying Joint Embedding Predictive Architectures (JEPA), which learn by predicting a compact representation of what is missing instead of reconstructing every detail.",
      invite: "Interested in working on this with us? Please send your CV.",
      action: "Send your CV",
    },
    researchNote: "These are areas of investigation, not published results.",
    tracks: [
      {
        title: "SLM development",
        body: "How can smaller language models serve focused tasks within limited compute and memory budgets? We investigate data selection, architecture, and training choices.",
      },
      {
        title: "Fine-tuning methods",
        body: "When does model adaptation outperform improvements to retrieval or prompting? We examine data quality, parameter-efficient methods, and held-out evaluation.",
      },
      {
        title: "Agentic system design",
        body: "How should context, tools, and human approval interact? We explore bounded workflows, harness design, and failure handling.",
      },
      {
        title: "Evaluation & reliability",
        body: "How can evaluation reveal failures before deployment? We study task-based testing, grounding, reproducibility, and regression checks.",
      },
    ],
    aboutTitle: "A Tokyo team connecting AI research with practical delivery.",
    aboutIntro:
      "BitLabs is an AI R&D and consulting company in Tokyo, working across language models, agents, applications, and secure cloud deployment.",
    mission:
      "Help people and businesses solve daily problems with practical AI, and support measurable business growth through secure, reliable systems.",
    principles: [
      {
        title: "Begin with the problem",
        body: "Understand the workflow and the people using it before choosing a model or framework.",
      },
      {
        title: "Make quality testable",
        body: "Agree on evidence, evaluate limitations, and document the conditions under which a system works.",
      },
      {
        title: "Build for the people who operate it",
        body: "Treat access controls, observability, documentation, and handover as part of delivery.",
      },
    ],
    contactTitle: "What would you like AI to help you do?",
    contactIntro:
      "Tell us about the workflow, the goal, and the constraints. A rough starting point is enough.",
    nextTitle: "What happens next",
    nextBody:
      "We will review your inquiry and follow up to understand the scope, relevant data, operating requirements, and possible next steps.",
    privacy:
      "We use the details you provide to respond to your inquiry. Please avoid including credentials, personal datasets, or confidential documents.",
    servicesTitle: "AI engineering around your business requirements.",
    servicesIntro:
      "Start from the problem you have. We agree on scope and on what success looks like, then build. We release only after the system passes evaluation and monitoring is in place.",
    services: [
      {
        id: "ai-agents",
        title: "AI Agent Solutions",
        body: "Automate multi-step work across documents and business systems, within clear limits.",
        gets: "An agent connected to your tools, with limited permissions, approval steps, and a trace of each task.",
        check:
          "Tested on real tasks before release, then tracked against the same baseline.",
        deliver:
          "Workflow design, retrieval, tool integrations, context and harness engineering, approval steps, and task traces. Before release: an evaluation suite built from real tasks, tracing and monitoring with alert thresholds, and a release gate. OpenClaw customization where appropriate.",
        evaluate:
          "Completion and escalation behavior, source grounding, tool authorization, and recovery from failed actions. After release: drift, failure rate, escalation rate, and cost are monitored against the baseline.",
      },
      {
        id: "enterprise-ai",
        title: "Enterprise AI Solutions",
        body: "Fit AI into the architecture, governance, and processes you already have.",
        gets: "An architecture assessment, integration design, proof of concept, and implementation roadmap.",
        check:
          "Against your workflow, data boundaries, and stakeholder requirements.",
        deliver:
          "Architecture assessment, integration design, proof of concept, evaluation plan, and an implementation roadmap.",
        evaluate:
          "Workflow fit, data boundaries, stakeholder acceptance, and integration and operational constraints.",
      },
      {
        id: "model-training",
        title: "LLM/SLM Training & Fine-tuning",
        body: "For when a general model cannot meet your quality, size, or cost requirements.",
        gets: "Prepared data, a trained or adapted model, and a comparison with simpler options.",
        check:
          "On examples the model has never seen, alongside speed and cost.",
        deliver:
          "Data preparation, training or fine-tuning pipelines (including LoRA and QLoRA adapters), model comparison, and inference optimization. Pre-training requires suitable data and compute; weight-level adaptation requires model access and licensing. Closed models depend on provider-supported options.",
        evaluate:
          "Held-out task quality, baseline comparison, regressions, latency, memory, and training and serving costs.",
      },
      {
        id: "ai-applications",
        title: "Custom AI Applications",
        body: "Give your team an interface that makes AI useful in daily work.",
        gets: "A React application with secure integrations, feedback capture, and human review.",
        check:
          "Usability, accessibility, and how it handles uncertain or failed answers.",
        deliver:
          "React applications, secure backend integrations, retrieval interfaces, feedback capture, and human review workflows.",
        evaluate:
          "Task usability, accessibility, grounded responses, latency, and handling of uncertain or failed outputs.",
      },
      {
        id: "cloud-deployment",
        title: "Secure Cloud Deployment",
        body: "Move a prototype into an environment you can control and maintain.",
        gets: "A cloud or private deployment with least-privilege access, monitoring, recovery plans, and documentation.",
        check: "Access boundaries, behavior under load, and rollback.",
        deliver:
          "Cloud or private deployment design, least-privilege access, secrets management, release pipelines, monitoring, recovery plans, and operational documentation.",
        evaluate:
          "Access boundaries, load behavior, rollback and recovery, monitoring coverage, and operating cost.",
      },
    ],
    productsTitle: "What we build",
    productsIntro: "Five kinds of AI systems we design and deliver.",
    stagesLabel: "Typical stages",
    products: [
      {
        id: "p-autonomous-agents",
        title: "Autonomous agents",
        body: "Plan multi-step work, call permitted tools, and stop or escalate at defined limits.",
        stages: [
          "Plan & tools",
          "Approval gate",
          "Evaluate",
          "Monitor",
          "Deploy",
        ],
        deliver:
          "Planning and tool-use harness, scoped credentials, step budgets, and escalation to a person. An evaluation suite and trace monitoring come first; release follows once both pass.",
        evaluate:
          "Task completion, tool authorization, behavior after failed steps, and when the agent stops or escalates, checked before release and monitored in production.",
        serviceId: "ai-agents",
      },
      {
        id: "p-workflow-agents",
        title: "Workflow automation agents",
        body: "Handle intake, triage, and documents, with people approving the steps that matter.",
        stages: [
          "Trigger & act",
          "Human review",
          "Evaluate",
          "Monitor",
          "Deploy",
        ],
        deliver:
          "Process mapping, system integrations, routing rules, review queues, and an audit trail for every action. Evaluation on real samples and monitoring dashboards precede deployment.",
        evaluate:
          "Routing accuracy on real samples, exception handling, review load, and recovery from failed actions, tracked after release as well.",
        serviceId: "ai-agents",
      },
      {
        id: "p-voice-agents",
        title: "Voice agents",
        body: "Spoken support, intake, or internal tools, with a clear handoff to a person.",
        stages: [
          "Speech in",
          "Language model",
          "Tools & data",
          "Speech out",
          "Handoff",
        ],
        deliver:
          "Speech recognition and synthesis integration, turn-taking and interruption handling, tool access, transcripts with retention controls, and human handoff.",
        evaluate:
          "Recognition accuracy on your vocabulary, task completion, response latency against an agreed budget, and handoff behavior.",
        serviceId: "ai-applications",
      },
      {
        id: "p-llm-fine-tuning",
        title: "LLM fine-tuning",
        body: "Adapt a model to your domain when better prompting is not enough and licensing permits.",
        stages: [
          "Data curation",
          "Adaptation",
          "Held-out evaluation",
          "Release gate",
        ],
        deliver:
          "Dataset preparation, parameter-efficient fine-tuning with LoRA (low-rank adapters) or QLoRA (adapters trained on a quantized base model to reduce GPU memory), or full fine-tuning, where access and licensing permit. Baseline comparison and model packaging.",
        evaluate:
          "Held-out quality against a simpler baseline, regressions, adapter versus full fine-tuning trade-offs, and serving cost.",
        serviceId: "model-training",
      },
      {
        id: "p-gpu-inference",
        title: "GPU inference stack",
        body: "Run open-weight models on your own cloud or hardware when a hosted API is too slow or your data can’t leave.",
        stages: [
          "Model weights",
          "Batching & KV cache",
          "GPU serving",
          "Routing & scaling",
          "Monitoring",
        ],
        deliver:
          "Serving-engine selection, quantization and batching configuration, multi-GPU layout, load testing that reports prefill and decode separately, autoscaling, and observability on cloud or private hardware.",
        evaluate:
          "Prefill latency (time to first token) and decode latency (per token) at p95 and p97, plus throughput, measured on your workload. Also memory use, cost per request, and behavior under load and failure.",
        serviceId: "cloud-deployment",
      },
    ],
    deliverLabel: "What we deliver",
    getsLabel: "What you get",
    checkLabel: "How we check it",
    detailsLabel: "Technical details",
    evaluateLabel: "How we evaluate",
    closingTitle: "Bring us the problem. We’ll work through the possibilities.",
    closingBody:
      "A workflow to improve, a model to adapt, or a prototype ready for its next step.",
    footer:
      "AI research and engineering for practical business use. Based in Tokyo, Japan.",
    diagram: {
      title: "From a request to a reviewed action",
      input: "Your workflow",
      context: "Relevant context",
      model: "Model + harness",
      tools: "Permitted tools",
      review: "Human approval",
      output: "Useful action",
      rail: "Evaluate · Observe · Improve",
      caption:
        "An illustrative system: context informs the model; permissions and human review bound its actions.",
    },
  },
  ja: {
    nav: ["サービス", "研究", "会社情報", "プロジェクトのご相談"],
    cta: "プロジェクトのご相談",
    explore: "取り組みを見る",
    introVideo: {
      label: "紹介動画を見る",
      duration: "3:20 · English",
      close: "動画を閉じる",
      title: "BitLabs 紹介動画",
    },
    showreel: {
      eyebrow: "ショーリール · 0:21",
      title: "動きで見る BitLabs",
      play: "ショーリールを再生",
      pause: "ショーリールを一時停止",
      soundOn: "音声をオンにする",
      soundOff: "ミュート",
      replay: "もう一度再生",
    },
    allServices: "サービスを見る",
    readExample: "解説付きワークフローを読む",
    tryExample: "合成データの例で試す",
    headline: ["AI研究の深さを、", "事業で使える力へ。"],
    intro:
      "BitLabsは、業務フロー、データ、運用要件に合わせてAIエージェントを構築し、言語モデルを最適化し、安全なアプリケーションを届けます。",
    needsTitle: "改善したい業務から、始めましょう。",
    needs: [
      {
        title: "複雑な業務フローを自動化する",
        body: "情報、ツール、人の判断をつなぎ、繰り返しの引き継ぎを減らします。",
      },
      {
        title: "モデルの品質や効率を高める",
        body: "コンテキストの改善、ファインチューニング、小型モデルから合う方法を見極めます。",
      },
      {
        title: "試作品を本番運用へ進める",
        body: "実験を、明確な基準と運用計画を備えたアプリケーションにします。",
      },
    ],
    deliveryTitle: "目指す品質を共有し、実装で確かめる。",
    delivery: [
      {
        title: "業務を理解する",
        body: "利用者、データ、人の判断が必要な箇所を整理します。",
      },
      {
        title: "評価基準を定める",
        body: "品質、速度、コスト、想定する失敗について合意します。",
      },
      {
        title: "構築し、検証する",
        body: "合意した基準に照らして改善します。",
      },
      {
        title: "導入し、引き継ぐ",
        body: "文書化し、復旧を検証し、運用担当者へ引き継ぎます。",
      },
    ],
    securityTitle: "安全性を、設計の段階から。",
    securityIntro:
      "データとリスクに合わせて対策を設計します。要件に応じて、AWS、Azure、プライベート基盤で運用できます。",
    security: [
      {
        title: "データの境界",
        body: "モデルに渡す情報、データの移動先、保存範囲を定めます。",
      },
      {
        title: "ツールの権限",
        body: "認証情報と操作を必要最小限に絞り、重要な変更には承認を設けます。",
      },
      {
        title: "監視と復旧",
        body: "処理の追跡、障害対応、ロールバック、安全な停止を備えます。",
      },
    ],
    researchTitle: "実装の判断につながる研究。",
    researchIntro:
      "現在、世界モデルとJEPAを研究しています。あわせて、小型モデル、ファインチューニング、エージェント設計、信頼性にも取り組んでいます。",
    currentResearch: {
      title: "現在の研究：世界モデルとJEPA",
      body: "世界モデルは、環境の変化のしかたを学び、行動する前に何が起こりうるかを予測するためのモデルです。私たちは、欠けた情報を細部まで復元するのではなく、その要点となる表現を予測して学習するJEPA（Joint Embedding Predictive Architecture）を研究しています。",
      invite:
        "この研究に関心のある方は、ぜひ履歴書・職務経歴書をお送りください。",
      action: "履歴書を送る",
    },
    researchNote: "研究の方向性の紹介であり、公表済みの成果ではありません。",
    tracks: [
      {
        title: "SLMの開発",
        body: "限られた計算資源とメモリで、特定の業務に役立つ小型言語モデルをどう作るか。データ選定、アーキテクチャ、学習方法を探究します。",
      },
      {
        title: "ファインチューニング手法",
        body: "検索やプロンプトの改善よりファインチューニングが有効なのはどのような条件か。データ品質、パラメータ効率の高い手法、未学習データでの評価を検討します。",
      },
      {
        title: "エージェントシステムの設計",
        body: "コンテキスト、ツール、人の承認をどう組み合わせるか。制約を持つワークフロー、ハーネスの設計、失敗時の処理を検討します。",
      },
      {
        title: "評価と信頼性",
        body: "導入前に失敗を発見するための評価とは何か。業務単位のテスト、根拠の確認、再現性、回帰テストを研究します。",
      },
    ],
    aboutTitle: "東京から、AI研究と実用化をつなぐ。",
    aboutIntro:
      "BitLabsは東京のAI研究開発・コンサルティング企業です。言語モデル、エージェント、アプリケーション、安全なクラウド導入に取り組みます。",
    mission:
      "実用的なAIで人と企業の日々の課題を解決し、安全で信頼できるシステムを通じて、測定可能な事業の成長を支えます。",
    principles: [
      {
        title: "課題から考える",
        body: "モデルやフレームワークを選ぶ前に、業務と利用する人を理解します。",
      },
      {
        title: "品質を確かめられる形にする",
        body: "判断の根拠を共有し、限界を評価し、システムが機能する条件を記録します。",
      },
      {
        title: "運用する人を見据えて作る",
        body: "アクセス制御、監視、文書化、引き継ぎまでを開発の一部として扱います。",
      },
    ],
    contactTitle: "AIで、どんな業務を変えたいですか。",
    contactIntro:
      "対象の業務、目標、制約をお聞かせください。構想の段階からご相談いただけます。",
    nextTitle: "ご相談後の流れ",
    nextBody:
      "内容を確認のうえ、対象範囲、関連データ、運用要件、進め方についてご連絡します。",
    privacy:
      "お送りいただいた情報は、お問い合わせへの対応に使用します。認証情報、個人データ、機密文書は記載しないでください。",
    servicesTitle: "事業の要件に合わせたAIエンジニアリング。",
    servicesIntro:
      "課題に合うところから始めます。対象範囲と成功の基準を一緒に決めてから構築します。評価に合格し、監視の体制が整うまでリリースしません。",
    services: [
      {
        id: "ai-agents",
        title: "AIエージェントソリューション",
        body: "文書や業務システムをまたぐ複数の処理を、明確な範囲の中で自動化します。",
        gets: "お使いのツールとつながるエージェント。権限の制限、承認の手順、処理の記録を備えます。",
        check:
          "リリース前に実際のタスクで検証し、リリース後も同じ基準で確認します。",
        deliver:
          "業務設計、検索、ツール連携、コンテキストとハーネスの設計、承認手順、処理ログ。リリース前に、実際のタスクに基づく評価セット、アラート基準付きのトレースと監視、リリース判定を整備します。要件に応じてOpenClawのカスタマイズにも対応します。",
        evaluate:
          "タスクの達成とエスカレーション、情報の根拠、ツールの認可、処理失敗からの復旧。リリース後も、品質の乖離、失敗率、エスカレーション率、コストをベースラインと比較して監視します。",
      },
      {
        id: "enterprise-ai",
        title: "エンタープライズAIソリューション",
        body: "既存のシステム構成、ガバナンス、業務プロセスに合わせてAIを取り入れます。",
        gets: "アーキテクチャの評価、連携設計、概念実証、実装ロードマップ。",
        check: "業務との適合、データの境界、関係者の要件に照らして確認します。",
        deliver:
          "アーキテクチャの評価、連携設計、概念実証、評価計画、実装ロードマップ。",
        evaluate:
          "業務との適合性、データ境界、関係者の受け入れ条件、連携と運用の制約。",
      },
      {
        id: "model-training",
        title: "LLM・SLMの事前学習とファインチューニング",
        body: "汎用モデルでは品質、サイズ、コストの要件を満たせない場合に。",
        gets: "整備したデータ、学習・調整したモデル、より簡単な方法との比較結果。",
        check:
          "学習に使っていないデータで品質を測り、速度とコストも確認します。",
        deliver:
          "データ整備、事前学習・ファインチューニングのパイプライン（LoRA・QLoRAアダプターを含む）、モデル比較、推論最適化。事前学習には適切なデータと計算資源が必要です。重みの調整はアクセス権とライセンスに依存し、非公開モデルでは提供元が対応する方法に限られます。",
        evaluate:
          "未学習のタスクでの品質、基準手法との比較、品質低下、遅延、メモリ、学習と推論のコスト。",
      },
      {
        id: "ai-applications",
        title: "カスタムAIアプリケーション",
        body: "AIを日々の業務で使いやすくする画面を作ります。",
        gets: "安全なシステム連携、フィードバック収集、人による確認を備えたReactアプリケーション。",
        check:
          "使いやすさ、アクセシビリティ、不確かな回答や失敗への対応を確認します。",
        deliver:
          "Reactアプリケーション、安全なバックエンド連携、検索画面、フィードバック収集、人による確認フロー。",
        evaluate:
          "業務上の使いやすさ、アクセシビリティ、回答の根拠、遅延、不確かな出力や失敗への対応。",
      },
      {
        id: "cloud-deployment",
        title: "安全なクラウド導入",
        body: "試作品を、管理と保守ができる環境へ移します。",
        gets: "最小権限、監視、復旧計画、運用文書を備えたクラウドまたはプライベート環境。",
        check: "アクセスの境界、負荷時の動作、ロールバックを検証します。",
        deliver:
          "クラウド・プライベート環境の設計、最小権限、シークレット管理、リリース基盤、監視、復旧計画、運用文書。",
        evaluate:
          "アクセス境界、負荷への対応、ロールバックと復旧、監視範囲、運用コスト。",
      },
    ],
    productsTitle: "私たちが構築するもの",
    productsIntro: "設計・提供している5種類のAIシステムです。",
    stagesLabel: "典型的な構成",
    products: [
      {
        id: "p-autonomous-agents",
        title: "自律型エージェント",
        body: "複数の作業を計画し、許可されたツールを使い、決められた範囲で停止や引き継ぎを行います。",
        stages: ["計画とツール", "承認ゲート", "評価", "監視", "デプロイ"],
        deliver:
          "計画とツール利用のハーネス、権限を絞った認証情報、ステップ上限、担当者へのエスカレーション。まず評価セットとトレース監視を整え、両方を通過してからリリースします。",
        evaluate:
          "タスクの完了、ツールの認可、失敗したステップ後の挙動、停止・エスカレーションの判断。リリース前に検証し、本番では継続して監視します。",
        serviceId: "ai-agents",
      },
      {
        id: "p-workflow-agents",
        title: "業務自動化エージェント",
        body: "受付、仕分け、文書処理を担い、重要な判断は人が承認します。",
        stages: ["トリガーと実行", "人による確認", "評価", "監視", "デプロイ"],
        deliver:
          "業務の整理、システム連携、振り分けルール、確認キュー、すべての操作の監査記録。実データでの評価と監視ダッシュボードをデプロイの前に整えます。",
        evaluate:
          "実データのサンプルでの振り分け精度、例外処理、確認の負荷、失敗した操作からの復旧。リリース後も追跡します。",
        serviceId: "ai-agents",
      },
      {
        id: "p-voice-agents",
        title: "音声エージェント",
        body: "問い合わせ、受付、社内ツール向けの音声対応。担当者への引き継ぎを明確にします。",
        stages: [
          "音声入力",
          "言語モデル",
          "ツールとデータ",
          "音声出力",
          "引き継ぎ",
        ],
        deliver:
          "音声認識・合成の統合、発話の切り替えと割り込みの処理、ツール連携、保存期間を管理した書き起こし、担当者への引き継ぎ。",
        evaluate:
          "お客様固有の用語での認識精度、タスクの完了、合意した基準に対する応答遅延、引き継ぎの挙動。",
        serviceId: "ai-applications",
      },
      {
        id: "p-llm-fine-tuning",
        title: "LLMファインチューニング",
        body: "プロンプトの工夫だけでは足りない場合に、ライセンスの範囲でモデルを専門領域に合わせます。",
        stages: [
          "データ整備",
          "モデル適応",
          "ホールドアウト評価",
          "リリース判定",
        ],
        deliver:
          "データセット準備、アクセスとライセンスが許す範囲で、LoRA（低ランクアダプター）やQLoRA（量子化したベースモデル上でアダプターを学習し、GPUメモリを抑える方式）によるパラメータ効率的なファインチューニング、または全体のファインチューニング。ベースライン比較とモデルのパッケージ化。",
        evaluate:
          "より単純なベースラインと比較したホールドアウト品質、性能の退行、アダプターと全体ファインチューニングのトレードオフ、提供コスト。",
        serviceId: "model-training",
      },
      {
        id: "p-gpu-inference",
        title: "GPU推論基盤",
        body: "ホスト型APIでは遅い場合や、データを外部に出せない場合に、お客様の環境でオープンウェイトモデルを動かします。",
        stages: [
          "モデル重み",
          "バッチ処理とKVキャッシュ",
          "GPU推論サーバー",
          "ルーティングとスケール",
          "監視",
        ],
        deliver:
          "推論エンジンの選定、量子化とバッチ処理の設定、マルチGPU構成、プリフィルとデコードを分けて報告する負荷試験、オートスケール、クラウドまたはプライベート環境での可観測性。",
        evaluate:
          "お客様の業務負荷で測定した、プリフィル遅延（最初のトークンまでの時間）とデコード遅延（トークンごと）のp95・p97、およびスループット。あわせてメモリ使用量、リクエストあたりのコスト、負荷や障害時の挙動。",
        serviceId: "cloud-deployment",
      },
    ],
    deliverLabel: "提供するもの",
    getsLabel: "提供するもの",
    checkLabel: "確認の方法",
    detailsLabel: "技術的な詳細",
    evaluateLabel: "評価の観点",
    closingTitle: "課題から、可能性を一緒に考えましょう。",
    closingBody:
      "改善したい業務、調整したいモデル、次の段階へ進めたい試作品についてご相談ください。",
    footer: "実用化につながるAI研究開発とエンジニアリング。東京、日本。",
    diagram: {
      title: "依頼から、確認を経た実行へ",
      input: "業務の依頼",
      context: "関連情報",
      model: "モデルとハーネス",
      tools: "許可されたツール",
      review: "人による承認",
      output: "業務での実行",
      rail: "評価 · 監視 · 改善",
      caption:
        "説明用の構成図。関連情報をモデルに渡し、権限と人の確認で実行範囲を制御します。",
    },
  },
};
