// お問い合わせ(Contact)ページ。
// GitHub Pages は静的サイトでフォームを「受け取る」処理はできないため、送信は
// Web3Forms(静的サイト向けフォーム送信サービス)へ AJAX で渡し、Web3Forms が
// 本人のメールへ転送する。自前サーバーは不要・サイトは Pages のまま。
import { useState, type FormEvent } from 'react';
import { PageShell } from '../components/PageShell';
import { HudCard, IconGitHub, IconX, NeonButton } from '../components/HudKit';
import { PROFILE } from '../data/profile';

// ページアクセント(panels.ts の contact と同色)。
const ACCENT = '#1f8fff';

// ★Web3Forms のアクセスキー。https://web3forms.com で「受け取りたいメール」を
//   入力すると発行される(アカウント登録なし・無料)。届け先はこのキーに紐づく
//   メールで決まる。キーは「送信専用」で、公開されても過去の送信内容を読まれる
//   ことはない設計なのでフロントに置いてよい。
//   届け先メールは Web3Forms 側でこのキーに紐づいている。
const WEB3FORMS_ACCESS_KEY = 'f9bf04e8-a1bb-4874-84b0-2bd1e6b5d078';

// input / textarea の共通スタイル。focus 時の枠線はページアクセント。
// プレースホルダは入力済みの値(text-white)とはっきり区別が付く必要があるので
// 白のままにはできない。/55 で折り合いを付けている。
const FIELD_CLASS =
  'w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-white placeholder-white/55 outline-none focus:border-[var(--page-accent)] disabled:opacity-60';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    // FormData(multipart)で送る。application/json だと CORS プリフライト(OPTIONS)が
    // 走り、Web3Forms 無料プランの「クライアントサイドのみ許可」で弾かれる。FormData は
    // 単純リクエストでプリフライトが起きないため通る(公式推奨・検証で確認)。
    // name / email / message / botcheck(ハニーポット)はフォームから自動で入る。
    // email は Web3Forms が返信先(reply-to)に使う。
    const formData = new FormData(form);
    formData.append('access_key', WEB3FORMS_ACCESS_KEY);
    formData.append(
      'subject',
      `ポートフォリオのお問い合わせ(${formData.get('name') || '名称未設定'} 様)`,
    );
    formData.append('from_name', 'ポートフォリオ お問い合わせ');
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const json = await res.json();
      if (json.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const sending = status === 'sending';

  return (
    <PageShell
      title="お問い合わせ"
      lead="お仕事のご相談・ご依頼はこちらから。内容を確認のうえ、折り返しご連絡します。お気軽にどうぞ。"
      accent={ACCENT}
    >
      <div className="grid gap-8 md:grid-cols-[1fr_320px]">
        {/* フォーム(送信完了後は御礼パネルに差し替え) */}
        <HudCard pad={false}>
          {status === 'success' ? (
            <div className="space-y-4 p-6 text-white sm:p-8">
              <p
                role="status"
                className="rounded-xl bg-emerald-400/15 px-4 py-3 text-sm leading-relaxed text-emerald-200"
              >
                送信ありがとうございます。内容を確認のうえ、折り返しご連絡します。
              </p>
              <NeonButton
                type="button"
                subtle
                className="w-full"
                onClick={() => setStatus('idle')}
              >
                続けて送信する
              </NeonButton>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-4 p-6 text-white sm:p-8"
            >
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium">
                  お名前 <span className="text-neon-magenta">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  disabled={sending}
                  autoComplete="name"
                  className={FIELD_CLASS}
                  placeholder="山田 太郎"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-sm font-medium"
                >
                  メールアドレス <span className="text-neon-magenta">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  disabled={sending}
                  autoComplete="email"
                  className={FIELD_CLASS}
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1 block text-sm font-medium"
                >
                  ご相談内容 <span className="text-neon-magenta">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  disabled={sending}
                  rows={6}
                  className={`resize-y ${FIELD_CLASS}`}
                  placeholder="プロジェクトの概要、ご希望の時期、ご予算感などをお書きください。"
                />
              </div>

              {/* ハニーポット(人間には見えない。bot が入れるとスパム判定される) */}
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <NeonButton type="submit" className="w-full" disabled={sending}>
                {sending ? '送信中…' : '送信する'}
              </NeonButton>

              {status === 'error' && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-400/15 px-4 py-3 text-sm leading-relaxed text-red-200"
                >
                  送信に失敗しました。お手数ですが時間をおいて再度お試しいただくか、下記のSNSからご連絡ください。
                </p>
              )}
            </form>
          )}
        </HudCard>

        {/* SNS(個人メールは公開せず、フォームと SNS を窓口にする) */}
        <aside className="space-y-4">
          <HudCard pad={false} className="text-white">
            <div className="p-6">
              <h2 className="mb-3 text-sm font-bold">その他の連絡先</h2>
              <ul className="space-y-2">
                {PROFILE.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 text-sm transition-colors hover:bg-white/10"
                    >
                      <span className="text-white/85">
                        {s.label === 'GitHub' ? (
                          <IconGitHub className="h-5 w-5" />
                        ) : (
                          <IconX className="h-[18px] w-[18px]" />
                        )}
                      </span>
                      <span className="font-medium">{s.label}</span>
                      <span className="text-white/60">{s.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </HudCard>
        </aside>
      </div>
    </PageShell>
  );
}
