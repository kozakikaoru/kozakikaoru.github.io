// プロダクト(Works)ページのコンテンツ。
// title は日本語のプロダクト名(英語のリポジトリ名は非表示=ユーザー指示)。
// note は本人が書いた説明で、句点(。)ごとに改行して表示する
// (note に \n を入れ、Works.tsx 側で whitespace-pre-line)。
// サムネイルは実素材(自作の WebP / mp4)を import して渡す。用意が無いものは
// GitHub の OG 自動生成画像(ogImage)を仮置きする。
import anthosDemo from '../assets/works/anthos-demo.mp4';
import careerAdvisorDemo from '../assets/works/career-advisor-demo.mp4';
import casinoSimulatorDemo from '../assets/works/casino-simulator-demo.mp4';
import claudeCodeTutorialDemo from '../assets/works/claude-code-tutorial-demo.webp';
import companyAgents from '../assets/works/company-agents.webp';
import cornerCutReversiDemo from '../assets/works/corner-cut-reversi-demo.webp';
import engineerTutorialDemo from '../assets/works/engineer-tutorial-demo.webp';
import pokerCasinoDemo from '../assets/works/poker-casino-demo.mp4';
import topPageDemo from '../assets/works/top-page-demo.mp4';

export interface Work {
  /** 内部識別子(React key・ファイル名の元)。 */
  id: string;
  /** 見出しに出す日本語のプロダクト名。 */
  title: string;
  /** 本人が書いた説明。句点(。)ごとに改行して表示する。 */
  note: string;
  /** サムネイル画像。実素材が無い場合の OG 自動生成画像など。videoUrl があれば
      そちらが優先され、imageUrl は video 非対応環境のフォールバックになる。
      動画のみ・画像を持たない作品では省略可。 */
  imageUrl?: string;
  /** サムネイルの切り出し位置(CSS object-position)。2:1 素材を 16:9 枠で
      使うため左右が切れる。未指定は 'left center'(OG のリポジトリ名を守る)。 */
  imagePos?: string;
  /** デモ動画(mp4)。指定するとサムネイルの代わりに無音・自動再生・ループの
      <video> を出す(アニメWebPより動きの圧縮が効き、高画質でも軽いため)。 */
  videoUrl?: string;
  /** GitHub Pages の公開 URL。無いものはリポジトリのみ、または未公開。 */
  pagesUrl?: string;
  /** GitHub リポジトリ URL。公開リポジトリが無い作品(非公開・未リリース)は省略。 */
  repoUrl?: string;
  /** 技術タグ。表示は SkillIcon 付きの Chip。 */
  tags: string[];
}

/** GitHub の OG 自動生成画像 URL(1200×600)。 */
function ogImage(repo: string): string {
  return `https://opengraph.githubassets.com/1/kozakikaoru/${repo}`;
}

// 並び順: 進路提案アプリを先頭に、カジノ2種は末尾に(ユーザー指示。並びのみ指定で
// レイアウトは普通詰め)。
export const WORKS: Work[] = [
  {
    id: 'career_advisor',
    title: '進路提案アプリ',
    note: '個人的に母校の在校生から進路相談を受けることが多いので開発しました。\n学校が斡旋する進学先・就職先だけが全てと思い込んでいる生徒が多いので、その選択肢を拡張するためにパーソナライズされた3つの選択肢を提案するアプリケーションです。\n現在の状況・目標・性格や価値観をたずねる質問への回答をLLMが読み解き、必要な学習や具体的な段取りまで含めて提案します。\n運用コストの面でリリースはしていませんが、提携してくださる企業さんがありましたら、より精度を上げて公開したいという願望はあります。',
    // ユーザー撮影の画面録画(1920×1080/16:9)を 1280×720・無音・H.264 に
    // 最適化(13MB→1.0MB)。imageUrl は video 非対応環境向けフォールバック。
    imageUrl: ogImage('career_advisor'),
    videoUrl: careerAdvisorDemo,
    // 公開はデモ版(LLM の運用コストの都合で本番運用は未リリース)。
    pagesUrl: 'https://kozakikaoru.github.io/career_advisor/',
    repoUrl: 'https://github.com/kozakikaoru/career_advisor',
    tags: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS', 'LLM'],
  },
  {
    id: 'anthos',
    title: 'Anthos -文章が一輪の花になる日記アプリ-',
    note: '日記を書くと、その文章だけのお花が一輪咲きます。\n文字数や言葉の雰囲気から花の形や色が決まるので、その文章以外で同じ花は産まれません。\n咲いた花は小屋のまわりに一輪ずつ植えられていって、毎日書くほど自分だけの庭が育っていきます。\n気に入った一輪は、文章入りの画像にしてSNSでシェアすることもできます。',
    // ユーザー撮影の画面録画(1920×1080/16:9)を 1280×720・無音・H.264 に
    // 最適化(8.7MB→227KB)。imageUrl は video 非対応環境向けフォールバック。
    imageUrl: ogImage('anthos'),
    videoUrl: anthosDemo,
    pagesUrl: 'https://kozakikaoru.github.io/anthos/',
    repoUrl: 'https://github.com/kozakikaoru/anthos',
    tags: ['JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'corner_cut_reversi_eval',
    title: '異形盤面オセロシミュレーター',
    note: '四隅が欠けていたり、普通の8x8ではない異形盤面オセロの評価値計算アプリです。\n評価ロジックはデータ駆動化しており、新規盤面を追加する際も一切ハードコードの必要がないようになってます。\nCPU対戦機能は5段階の難易度を用意しており、対戦中は1手毎に最善・善手・悪手の判定が出るので、遊戯しながらの練習が可能です。',
    // デモGIF(2:1)をWebP化して同梱(122KB→36KB)。盤面が中央にあり左右は
    // 暗い余白なので、16:9枠では中央クロップ(切れるのは余白だけ)。
    imageUrl: cornerCutReversiDemo,
    imagePos: 'center',
    pagesUrl: 'https://kozakikaoru.github.io/corner_cut_reversi_eval/',
    repoUrl: 'https://github.com/kozakikaoru/corner_cut_reversi_eval',
    tags: ['TypeScript', 'Vite', 'CSS'],
  },
  {
    id: 'engineer_tutorial',
    title: 'エンジニア1年生向け学習チュートリアル',
    note: 'エンジニア1年生のための、gitやターミナルコマンドを「1ページ1コマンド」程度の小さなステップでやさしく学べる学習サイトです。\n読了トラッキング・章末テスト・間違えた所だけ集まる復習リストで、「読んだ」だけで終わらない設計になっています。\nエンジニアのハードルを和らげるために、ふんわりパステルのポップなUIにしました。',
    // デモGIFをアニメーションWebPに変換して同梱(1.6MB→491KB・mixed圧縮で文字くっきり・16:9)。
    imageUrl: engineerTutorialDemo,
    pagesUrl: 'https://kozakikaoru.github.io/engineer_tutorial/',
    repoUrl: 'https://github.com/kozakikaoru/engineer_tutorial',
    tags: ['JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'claude_code_tutorial',
    title: 'ClaudeCodeチュートリアル',
    note: 'ClaudeCodeの使い方を、初心者からプロまで体系的に学べる日本語チュートリアルサイト。\n1画面ずつめくるステップ型UIで、ターミナル版／デスクトップ版で異なる操作も網羅、専門用語のツールチップを実装し解像度高く理解できるようになっております。\n現在全44章をAstro＋MDXで構築、用語集の一元管理やナビ自動生成など保守性まで作り込みました。',
    // デモGIFをアニメーションWebPに変換して同梱(3.4MB→957KB・mixed圧縮・16:9)。
    imageUrl: claudeCodeTutorialDemo,
    pagesUrl: 'https://kozakikaoru.github.io/claude_code_tutorial/',
    repoUrl: 'https://github.com/kozakikaoru/claude_code_tutorial',
    tags: ['Astro', 'MDX', 'TypeScript', 'CSS'],
  },
  {
    id: 'company',
    title: '開発サポート秘書ちゃん（ClaudeCodeプラグイン）',
    note: 'ClaudeCode上で複数のAIエージェントを役割分担させる、マルチエージェント・オーケストレーションのプラグイン。\n受付役の秘書がユーザーの要望を解釈し、企画・実装・監査・調査・顧問の5つの専門エージェントへタスクを自動で振り分けて開発をサポートします。\nもともと自分で使うために開発したもので、このページのほとんどの作品も、これを使って制作しています。',
    // 秘書ちゃんが5つの専門エージェントへ振り分ける様子の生成イラスト(16:9)。
    // 元PNG(1672×941・1.9MB)を 1280×720・WebP に最適化(81KB)。
    imageUrl: companyAgents,
    repoUrl: 'https://github.com/kozakikaoru/company',
    tags: ['Shell'],
  },
  {
    id: 'kozakikaoru.github.io',
    title: '個人HP',
    note: '今ご覧いただいているこのサイトです。\n3Dに興味を持ち、その第一歩としてThree.jsでTOPページを作成しました。\n3D部分は遅延読み込みし、トップページ以外は軽量に表示されるよう設計しています。',
    // トップページの実録画(3D HUDパネル込み)をヘッドレスChromeのCDP screencastで
    // 収録し、H.264 mp4化(1280×720・約13秒ループ・約0.5MB)。
    // imageUrl は video 非対応環境向けフォールバック。
    imageUrl: ogImage('kozakikaoru.github.io'),
    videoUrl: topPageDemo,
    pagesUrl: 'https://kozakikaoru.github.io/',
    repoUrl: 'https://github.com/kozakikaoru/kozakikaoru.github.io',
    tags: ['TypeScript', 'React', 'Three.js', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'casino_simulator',
    title: 'マーチンゲールシミュレーター',
    note: '自作のポーカー式カジノや類似のゲーム向けの特殊マーチンゲールのシミュレーターです。\n所持チップや賭ける役などを設定すると、マーチン表を自動生成できます。\nシミュレーション実行すると、モンテカルロ法で大量に結果を算出し、勝率・破産率・期待値・資金分布・資金推移グラフが算出されます。',
    // ユーザー撮影の画面録画(1920×1080/16:9)を 1280×720・無音・H.264 に
    // 最適化(8.5MB→724KB)。imageUrl は video 非対応環境向けフォールバック。
    // リポジトリは casino_simulator → martingale_simulator にリネーム済み。
    // 公開 URL / リポジトリ URL は新名に合わせる(id と同梱アセット名は内部識別子
    // なので据え置き)。旧 /casino_simulator/ はリネームで死にリンク化している。
    imageUrl: ogImage('martingale_simulator'),
    videoUrl: casinoSimulatorDemo,
    pagesUrl: 'https://kozakikaoru.github.io/martingale_simulator/',
    repoUrl: 'https://github.com/kozakikaoru/martingale_simulator',
    tags: ['TypeScript', 'React', 'Vite', 'CSS'],
  },
  {
    id: 'poker_casino',
    title: 'ポーカー式カジノ',
    note: 'テキサスホールデムを軸にしたスマホ向けのカジノアプリです。\nReact NativeのExpoで開発していて、インゲーム部分はひと通り遊べる状態、SNS機能は開発途中です。\nまだリリースはしていません。',
    // ユーザー撮影の画面録画(1920×1080/16:9)を 1280×720・無音・H.264 に
    // 最適化(9.9MB→558KB)。未公開・非公開リポのためリンクは無し(video のみ)。
    videoUrl: pokerCasinoDemo,
    tags: ['React Native', 'Expo', 'TypeScript', 'Vitest'],
  },
];
