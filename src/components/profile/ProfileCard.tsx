import { useId, useState } from "react";
import { Avatar } from "./Avatar";
import { BadgeArt, BadgeArtDefs } from "./BadgeArt";
import { BadgeShelf } from "./BadgeShelf";
import { Frame } from "./Frame";
import { CardBorder, LittleDetail } from "./CardOrnaments";
import { CardEffects } from "./CardEffects";
import { useCardEffect } from "@/hooks/use-card-effect";
import type { CardEffectRun } from "@/lib/card-motion";
import { RankStamp } from "@/components/write/RankStamp";
import { BADGES, RANKS } from "@/lib/rewards";
import { resolveAccent, resolveStamp } from "@/lib/quest-prefs";
import { isBannerData, type PublicBanner } from "@/lib/friend-banner";
import {
  PROFILE_GLYPHS,
  initialOf,
  isAvatarDataUrl,
  type Avatar as AvatarData,
} from "@/lib/profile";
import {
  FRIEND_STATUS_LABELS,
  FRIEND_TAG_LABELS,
  friendCardAge,
  resolveDeco,
  type CardScene,
  type FriendCard,
  type FriendPhoto,
  type PublicIdentity,
} from "@/lib/friends";

type SharedProps = {
  data: FriendCard | null;
  cover: PublicIdentity;
  scenes: readonly CardScene[];
  draft?: boolean;
  sharing?: boolean;
  renderDefs?: boolean;
  bannerError?: string | null;
  onRetryBanner?: () => void;
  motionRun?: CardEffectRun | null;
  motionActive?: boolean;
};
type Props = SharedProps &
  (
    | {
        mode: "self";
        privateAvatar: AvatarData;
        localBanner?: string | null;
        onEdit?: () => void;
        onStat?: (metric: "streak" | "carved" | "mastered") => void;
      }
    | {
        mode: "friend";
        banner?: PublicBanner | null;
        photo?: FriendPhoto | null;
        onRemove?: () => void;
        onBlock?: () => void;
      }
  );
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function publicAvatar(
  name: string,
  glyph: string,
  photo: FriendPhoto | null,
  card: FriendCard | null,
): AvatarData {
  if (card?.ph && photo?.rev === card.rev && isAvatarDataUrl(photo.data))
    return { kind: "photo", url: photo.data };
  const symbol = PROFILE_GLYPHS.find((item) => item.id === glyph);
  return symbol
    ? { kind: "glyph", char: symbol.char, id: symbol.id }
    : { kind: "initial", char: initialOf(name) };
}
function sharingDay(day: string) {
  const date = new Date(`${day}T12:00:00`);
  return Number.isFinite(date.getTime())
    ? date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : day;
}

/** Shared self/draft/published renderer. A closed cover never renders numeric content. */
export function ProfileCard(props: Props) {
  const heading = useId();
  const moonGradId = `kiroku-moon-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [shelfOpen, setShelfOpen] = useState(false);
  const data = props.data;
  const name = data?.n ?? props.cover.n;
  const badges = data?.bd ?? {};
  const deco = resolveDeco(data, badges);
  const accent = resolveAccent(data?.acc, badges);
  const motion = useCardEffect(
    data ? deco.fx : "none",
    props.motionRun,
    (props.motionActive ?? true) && data !== null,
  );
  const avatar =
    props.mode === "self"
      ? props.privateAvatar
      : publicAvatar(name, data?.g ?? props.cover.g, props.photo ?? null, data);
  const scene = deco.bannerId || deco.bk === undefined ? undefined : props.scenes[deco.bk];
  const upload =
    props.mode === "self"
      ? isBannerData(props.localBanner)
        ? props.localBanner
        : null
      : data?.bannerId && props.banner?.id === data.bannerId && isBannerData(props.banner.data)
        ? props.banner.data
        : null;
  const [failedBanner, setFailedBanner] = useState<string | null>(null);
  const visibleUpload = upload && failedBanner !== upload ? upload : null;
  const status = deco.statusText?.trim() || (deco.sb ? FRIEND_STATUS_LABELS[deco.sb] : "");
  const pins = (deco.pin?.split(",") ?? []).filter((id) => badges[id]);
  const earned = BADGES.filter((badge) => badges[badge.id]);
  const extra = earned.length - pins.length;
  const rank = data ? RANKS.find((item) => item.level === data.r) : undefined;
  const onStat = props.mode === "self" ? props.onStat : undefined;
  const active = data !== null;
  const menu =
    props.mode === "friend" && (props.onRemove || props.onBlock) ? (
      <details className="absolute right-3 top-3 z-10">
        <summary
          aria-label={`Actions for ${name}`}
          className={`grid min-h-11 min-w-11 cursor-pointer list-none place-items-center rounded-lg border border-border bg-glass-strong px-3 ${focus}`}
        >
          •••
        </summary>
        <div className="absolute right-0 mt-1 w-40 rounded-lg border border-border bg-background p-1 text-xs">
          {props.onRemove && (
            <button
              type="button"
              className={`min-h-11 w-full rounded px-3 text-left ${focus}`}
              onClick={props.onRemove}
            >
              Remove friend
            </button>
          )}
          {props.onBlock && (
            <button
              type="button"
              className={`min-h-11 w-full rounded px-3 text-left text-destructive ${focus}`}
              onClick={props.onBlock}
            >
              Block
            </button>
          )}
        </div>
      </details>
    ) : null;
  return (
    <article
      ref={motion.root}
      data-card-effect={data ? deco.fx : "none"}
      data-effect-phase={motion.phase}
      data-motion-allowed={motion.motionAllowed ? "true" : "false"}
      data-ambient-paused={motion.ambientPaused ? "true" : "false"}
      aria-labelledby={heading}
      data-card-accent={accent}
      className="profile-card relative w-full overflow-hidden rounded-2xl"
    >
      {props.renderDefs !== false && <BadgeArtDefs />}
      <div className="profile-card-banner-shell">
        <div
          aria-hidden="true"
          data-uploaded={Boolean(visibleUpload)}
          className={`profile-card-banner relative overflow-hidden bg-secondary ${scene || visibleUpload ? "" : "profile-card-banner-ink"}`}
        >
          {visibleUpload ? (
            <img
              src={visibleUpload}
              alt=""
              className="profile-card-upload size-full object-contain"
              onError={() => setFailedBanner(visibleUpload)}
            />
          ) : (
            scene && <img src={scene.url} alt="" className="size-full object-cover" />
          )}
          {!scene && !visibleUpload && (
            <div className="profile-ink-landscape" aria-hidden="true">
              <div className="profile-ink-stars">
                <span className="profile-ink-star" data-star="1" />
                <span className="profile-ink-star" data-star="2" />
                <span className="profile-ink-star" data-star="3" />
                <span className="profile-ink-star" data-star="4" />
              </div>
              <div className="profile-ink-moon-layer">
                <span className="profile-ink-moon-glow" />
                <svg viewBox="0 0 80 80" className="profile-ink-moon-svg" fill="none">
                  <defs>
                    <radialGradient id={moonGradId} cx="42%" cy="38%" r="58%">
                      <stop offset="0%" stopColor="var(--foreground)" stopOpacity="0.96" />
                      <stop offset="55%" stopColor="var(--primary)" stopOpacity="0.78" />
                      <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.22" />
                    </radialGradient>
                  </defs>
                  <circle
                    cx="40"
                    cy="40"
                    r="31"
                    stroke="var(--primary)"
                    strokeWidth="0.6"
                    opacity="0.24"
                  />
                  <circle cx="40" cy="40" r="23" fill={`url(#${moonGradId})`} opacity="0.9" />
                  <path
                    d="M47 19A21 21 0 0 1 55 53A19 19 0 0 0 47 19Z"
                    fill="var(--background)"
                    opacity="0.2"
                  />
                  <circle cx="34" cy="34" r="4.2" fill="var(--background)" opacity="0.09" />
                  <circle cx="45" cy="46" r="5.5" fill="var(--background)" opacity="0.07" />
                </svg>
              </div>
              <svg
                className="profile-ink-mountains profile-ink-far"
                viewBox="0 0 540 160"
                preserveAspectRatio="xMidYMax slice"
              >
                <path
                  d="M0 132 L78 72 L134 102 L228 24 L318 96 L388 52 L462 98 L540 62 V160 H0 Z"
                  opacity="0.16"
                />
                <path
                  d="M178 68 L228 24 L274 62"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="0.8"
                  opacity="0.16"
                />
              </svg>
              <div className="profile-ink-mist" />
              <svg
                className="profile-ink-mountains profile-ink-mid"
                viewBox="0 0 540 140"
                preserveAspectRatio="xMidYMax slice"
              >
                <path
                  d="M0 124 L62 74 L148 104 L252 44 L344 98 L428 58 L540 94 V140 H0 Z"
                  opacity="0.28"
                />
                <path
                  d="M252 44 L344 98 L428 58"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="0.9"
                  opacity="0.24"
                />
                <path
                  d="M294 26 L301 22 L308 26 M318 35 L323 32 L328 35"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.48"
                />
              </svg>
              <svg
                className="profile-ink-mountains profile-ink-fore"
                viewBox="0 0 540 100"
                preserveAspectRatio="xMidYMax slice"
              >
                <path d="M0 100 V64 Q96 28 192 68 T378 52 T540 64 V100 Z" opacity="0.45" />
                <path
                  d="M52 50 L56 38 L60 50 M66 47 L70 32 L74 47 M79 50 L82 40 L85 50"
                  fill="currentColor"
                  opacity="0.42"
                />
              </svg>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-scrim/70 to-transparent" />
          <span className="profile-card-wordmark">
            <b lang="ja">記録</b>{" "}
            <span>
              KIROKU
              <br />
              CALLING CARD
            </span>
          </span>
        </div>
        {data && <LittleDetail charm={deco.charm ?? "none"} />}
      </div>
      {data && <CardBorder border={deco.border ?? "none"} />}
      {data && <CardEffects effect={deco.fx} phase={motion.phase} token={motion.token} />}
      {(props.bannerError || (upload && failedBanner === upload)) && (
        <div className="px-4 pt-2 text-xs text-muted-foreground" role="status">
          <p>{props.bannerError ?? "Couldn't display this banner."}</p>
          {props.onRetryBanner && (
            <button
              type="button"
              className="studio-text-button"
              onClick={() => {
                setFailedBanner(null);
                props.onRetryBanner?.();
              }}
            >
              Retry banner
            </button>
          )}
        </div>
      )}
      {menu}
      {props.mode === "self" && props.onEdit && (
        <button
          type="button"
          className={`absolute right-3 top-3 z-10 min-h-11 rounded-lg border border-border bg-glass-strong px-3 text-xs ${focus}`}
          onClick={props.onEdit}
        >
          Edit card
        </button>
      )}
      <div className="profile-card-body">
        <div className="profile-card-avatar-row flex items-start gap-5">
          <Frame frame={data ? deco.fr : "plain"} className="profile-card-avatar-frame -mt-[39px]">
            <Avatar
              avatar={avatar}
              fallbackChar={initialOf(name)}
              className="profile-avatar size-[72px] bg-secondary text-3xl text-primary"
            />
            {data && deco.fx === "breath" && (
              <span key={motion.token} aria-hidden="true" className="profile-card-motion-ring" />
            )}
          </Frame>
          {data && status && (
            <div className="profile-card-status relative mt-3 min-w-0 rounded-2xl border border-border bg-glass-strong px-3 py-2 text-xs text-foreground">
              <span
                aria-hidden="true"
                className="absolute -left-3 top-3 size-2 rounded-full border border-border bg-glass-strong"
              />
              <span
                aria-hidden="true"
                className="absolute -left-[18px] top-1 size-1 rounded-full border border-border bg-glass-strong"
              />
              <span className="profile-card-status-text" title={status}>
                {status}
              </span>
            </div>
          )}
        </div>
        <div className="profile-card-name-row mt-4 flex min-w-0 flex-wrap items-center gap-2">
          <h2
            id={heading}
            className="min-w-0 break-words font-display text-2xl text-foreground [overflow-wrap:anywhere]"
          >
            {name}
          </h2>
          {data && deco.tg && (
            <span className="rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-[11px] text-primary">
              {FRIEND_TAG_LABELS[deco.tg]}
            </span>
          )}
        </div>
        {data && (
          <p className="profile-card-intro">
            {data.l > 0
              ? `${data.l} ${data.l === 1 ? "lesson" : "lessons"} into a lifelong adventure.`
              : "Every story starts with a single word."}
          </p>
        )}
        {props.draft && (
          <p className="profile-card-draft mt-2 text-xs font-medium text-primary">Draft preview</p>
        )}
        {!data ? (
          <p className="mt-3 text-sm text-muted-foreground">Desk closed</p>
        ) : (
          <>
            {active && (
              <>
                <div className="profile-card-rank mt-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground [&>[data-stamp]]:size-6 [&>[data-stamp]]:text-[10px]">
                  {rank && <RankStamp glyph={rank.glyph} stamp={resolveStamp(data.st, data.r)} />}
                  <span>{rank ? `${rank.glyph} ${rank.name}` : "A new chapter"}</span>
                </div>
                {earned.length > 0 && (
                  <div className="profile-card-pins mt-4 flex min-h-7 flex-wrap items-center gap-2">
                    {pins.map((id) => (
                      <span
                        key={id}
                        role="img"
                        aria-label={BADGES.find((badge) => badge.id === id)?.name ?? id}
                        title={BADGES.find((badge) => badge.id === id)?.name}
                      >
                        <BadgeArt id={id} className="size-7" />
                      </span>
                    ))}
                    {extra > 0 && (
                      <button
                        type="button"
                        aria-expanded={shelfOpen}
                        aria-label={`${extra} more earned badges. ${shelfOpen ? "Close" : "Open"} full badge shelf`}
                        className={`hit-area rounded-full border border-border px-1.5 py-0.5 text-[10px] ${focus}`}
                        onClick={() => setShelfOpen((open) => !open)}
                      >
                        +{extra}
                      </button>
                    )}
                  </div>
                )}
                <div className="profile-card-stats mt-5 grid grid-cols-3">
                  {(
                    [
                      ["streak", data.s],
                      ["carved", data.c],
                      ["mastered", data.m],
                    ] as const
                  ).map(([label, value]) => {
                    const content = (
                      <>
                        <span className="block font-display text-2xl font-medium tabular-nums text-primary">
                          {value}
                        </span>
                        <span className="mt-0.5 block break-words text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                          {label}
                        </span>
                      </>
                    );
                    const cls = "profile-card-stat min-w-0 py-3 text-center";
                    return onStat ? (
                      <button
                        key={label}
                        type="button"
                        className={`${cls} ${focus}`}
                        onClick={() => onStat(label)}
                        aria-label={`${value} ${label}. Open your progress.`}
                      >
                        {content}
                      </button>
                    ) : (
                      <div key={label} className={cls}>
                        {content}
                      </div>
                    );
                  })}
                </div>
                {shelfOpen && (
                  <BadgeShelf
                    badges={badges}
                    today={data.d}
                    includeDefs={false}
                    className="profile-card-shelf mt-4"
                  />
                )}
              </>
            )}
            <p className="profile-card-footer mt-4 text-[11px] text-muted-foreground">
              {props.draft
                ? "Only you can see this draft."
                : props.mode === "friend"
                  ? friendCardAge(data.t)
                  : props.sharing
                    ? `Sharing since ${sharingDay(data.sh)}`
                    : "Made yours, one day at a time."}
            </p>
            {props.mode === "friend" && !props.draft && (
              <p className="profile-card-footer mt-1 text-[11px] text-muted-foreground">
                Sharing since {sharingDay(data.sh)}
              </p>
            )}
          </>
        )}
      </div>
    </article>
  );
}
