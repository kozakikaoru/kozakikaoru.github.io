// プロダクト(Works)ページ。GitHub で公開している個人開発のアプリ・ツール一覧。
// カードは「公開ページ」「リポジトリ」の2リンクを内包するため、
// カード全体を <a> にはしない(リンクの入れ子は HTML として不正)。
// グリッドは 2 カラム止まり(3 カラムだとサムネイルが 309px まで縮んで主役にならない)。
import { useState } from 'react';
import { PageShell } from '../components/PageShell';
import {
  Chip,
  HudCard,
  IconExternal,
  IconGitHub,
} from '../components/HudKit';
import { SkillIcon } from '../components/SkillIcon';
import { WORKS, type Work } from '../data/works';

// ページアクセント(panels.ts の works と同色)。
const ACCENT = '#ff5566';

// アイコンリンクの共通スタイル。アイコン自体は 18px だが、
// タップ領域は 44px 角(モバイルの最小タップターゲット)を確保する。
// hover は色ではなく不透明度で出す(色はインライン style で決めており、
// クラスの hover:bg-* / hover:text-* ではインライン style に勝てないため)。
const ICON_LINK_CLASS =
  'inline-flex h-11 w-11 items-center justify-center rounded-lg transition-opacity hover:opacity-80';

export default function Works() {
  return (
    <PageShell title="個人開発" accent={ACCENT}>
      <div className="grid gap-6 sm:grid-cols-2">
        {WORKS.map((w, i) => (
          <WorkCard key={w.id} work={w} index={i} />
        ))}
      </div>
    </PageShell>
  );
}

/** プロダクト1件ぶんのカード。 */
function WorkCard({ work, index }: { work: Work; index: number }) {
  // OG 画像の取得に失敗したらグラデーションのフォールバックへ切り替える。
  const [imgFailed, setImgFailed] = useState(false);
  // 総数が奇数だと2カラムの最下段は1枚になる。最後の2枚(カジノ2種)を必ず
  // 同じ最下段に横並びにするため、後ろから2番目のカードを左カラム始点に固定する
  // (直前の行の右端が1マス空くが、下2枚が確実にペアで最下段に来る=ユーザー指示)。
  const pairAtBottom = index === WORKS.length - 2 ? 'sm:col-start-1' : '';

  return (
    <HudCard
      pad={false}
      // ホバーはその場で1.1倍にふわっと拡大(ユーザー指示)。原点は既定の中心の
      // まま=端へ寄せない。1.1倍なら最小幅でもビューポートからはみ出さない。
      // 拡大中は hover:z-30 で隣のカードの上に出す。
      className={`group flex flex-col transition-transform duration-300 hover:z-30 motion-safe:hover:scale-110 ${pairAtBottom}`}
    >
      {/* サムネイル。素材は 2:1(GitHub OG / 自作 WebP)だが枠は 16:9 に縦伸ばし
          (ユーザー指示)。あふれる分は object-position(既定 left)で右側を切る。
          暗スクリムは掛けず、内側のヘアラインで額装して画像を主役にする。 */}
      <div className="relative aspect-video w-full overflow-hidden">
        {work.videoUrl ? (
          // デモ動画(GIF代わりのmp4)。無音+autoPlay+playsInlineでスマホでも
          // GIFと同じ見え方になる。読み上げには aria-label で名前を渡す。
          <video
            src={work.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            aria-label={`${work.title}のデモ動画`}
            className="h-full w-full object-cover"
          />
        ) : imgFailed || !work.imageUrl ? (
          <div
            className="h-full w-full"
            style={{
              background:
                'linear-gradient(135deg, color-mix(in srgb, var(--page-accent) 40%, #0a1526), #0a1526)',
            }}
            aria-hidden="true"
          />
        ) : (
          <img
            src={work.imageUrl}
            alt={`${work.title}のサムネイル`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            // 16:9 枠に 2:1 素材を cover で入れるため左右どちらかが切れる。
            // 大事な要素は左寄りに多い(OG のリポジトリ名等)ので既定は左を残す。
            style={{ objectPosition: work.imagePos ?? 'left center' }}
            className="h-full w-full object-cover"
          />
        )}
        {/* 額装の内側ヘアライン(画像とカードの境目を締める) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.12)' }}
        />
      </div>

      {/* 情報 */}
      <div className="flex flex-1 flex-col p-5 text-white">
        <h2 className="text-base font-bold">{work.title}</h2>
        <p className="mt-2 text-sm text-white/90">{work.summary}</p>
        {/* 補足は句点ごとに改行(データ側で \n・ここで whitespace-pre-line) */}
        <p className="mt-1.5 flex-1 whitespace-pre-line text-xs leading-relaxed text-white/75">
          {work.note}
        </p>

        {/* 技術タグ(GitHub の実データ・公式カラーのアイコン付きチップ) */}
        <ul className="mt-3 flex flex-wrap items-center gap-1.5">
          {work.tags.map((t) => (
            <li key={t}>
              <Chip className="gap-1.5">
                <SkillIcon name={t} />
                {t}
              </Chip>
            </li>
          ))}
        </ul>

        {/* リンク(公開ページ / リポジトリ)。どちらも無い作品(未公開・非公開リポ)は
            行ごと省略する。読み上げ名は <a> の aria-label に置く(SVG 側は aria-hidden)。 */}
        {(work.pagesUrl || work.repoUrl) && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {work.pagesUrl && (
              <a
                href={work.pagesUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${work.title}を新しいタブで開く`}
                title={`${work.title}を新しいタブで開く`}
                className={ICON_LINK_CLASS}
                style={{
                  border:
                    '1px solid color-mix(in srgb, var(--page-accent) 55%, transparent)',
                  background:
                    'color-mix(in srgb, var(--page-accent) 14%, transparent)',
                  color: 'var(--page-accent-text)',
                }}
              >
                <IconExternal />
              </a>
            )}
            {work.repoUrl && (
              <a
                href={work.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${work.title}のGitHubリポジトリを新しいタブで開く`}
                title={`${work.title}のGitHubリポジトリを新しいタブで開く`}
                className={`${ICON_LINK_CLASS} border border-white/20 bg-white/[0.06]`}
                // 文字色は className では効かない(index.css の a{color:inherit} が
                // レイヤー外にあり、@layer utilities の text-* に勝つため)。style で直接指定する。
                style={{ color: 'rgba(255,255,255,0.85)' }}
              >
                <IconGitHub />
              </a>
            )}
          </div>
        )}
      </div>
    </HudCard>
  );
}
