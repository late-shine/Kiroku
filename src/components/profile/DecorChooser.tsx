import { useEffect, useRef, useState, type ReactNode } from "react";
import { Award, Check, ChevronDown, ChevronUp, Eye, Palette, UserRound } from "lucide-react";
import { BADGES } from "@/lib/rewards";
import {
  FRIEND_TAGS,
  FRIEND_STATUSES,
  FRIEND_STATUS_LABELS,
  FRIEND_TAG_LABELS,
  resolveDeco,
  MAX_STATUS_LENGTH,
  normalizeStatusInput,
  validStatusInput,
  type CardScene,
  type FriendDecoration,
} from "@/lib/friends";
import { Frame } from "./Frame";
import { DecorationCollection } from "./DecorationCollection";
import { OrnamentSample } from "./CardOrnaments";
import { EffectSample } from "./CardEffects";
import { cardEffectRun, type CardEffectRun } from "@/lib/card-motion";
import { decorationDefinition } from "@/lib/friend-decorations";
import { BadgeArt } from "./BadgeArt";
import { formatDay } from "./BadgeShelf";
import { BannerEditor } from "./BannerEditor";
import type { BannerDraft, BannerScope } from "@/lib/friend-banner";

const PANELS = [
  { id: "about", label: "About", icon: UserRound },
  { id: "style", label: "Style", icon: Palette },
  { id: "badges", label: "Badges", icon: Award },
] as const;
type Panel = (typeof PANELS)[number]["id"];

/**
 * One live preview, one editor with About / Style / Badges sections. Existing draft and revisioned-save ownership is
 * preserved. This component stays mounted while the Profile switches between Calling Card and Desk & Account, so the
 * draft, the captured settings revision and the open crop editor all survive that switch.
 */
export function DecorChooser({
  saved,
  localDraft,
  revision,
  loaded,
  motionReady,
  accountMode,
  disabled,
  scenes,
  badges,
  today,
  onDraft,
  onSave,
  renderPreview,
  identityEditor,
  rankLine,
  cardLinks,
  circleInvite,
  cropActive,
  bannerDraft,
  bannerScope,
  bannerError,
  onBannerChange,
  bannerLoading,
  bannerLoadError,
  bannerRemoving,
  onBannerLoad,
  onBannerRemove,
  onBannerDiscard,
  onBannerDeselect,
  previewAsFriend,
  onPreviewChange,
  friendPreview,
  previewAvailable,
  saveError,
  publicationPending,
  onManageSharing,
}: {
  saved: FriendDecoration;
  localDraft: FriendDecoration | null;
  revision: string | null;
  loaded: boolean;
  motionReady: boolean;
  accountMode: boolean;
  disabled: boolean;
  scenes: readonly CardScene[];
  badges: Readonly<Record<string, string>>;
  /** Local day (YYYY-MM-DD), used only to word the "Earned <date>" captions. */
  today: string;
  onDraft: (value: FriendDecoration | null) => unknown;
  onSave: (value: FriendDecoration, revision: string | null) => Promise<boolean>;
  renderPreview: (
    value: FriendDecoration,
    dirty: boolean,
    banner: BannerDraft | null,
    run: CardEffectRun | null,
  ) => ReactNode;
  identityEditor: ReactNode;
  /** The writing rank line (null while Writing practice is off); shown at the top of Badges. */
  rankLine: ReactNode;
  /** Two small shortcut links drawn below the card. */
  cardLinks: ReactNode;
  circleInvite: ReactNode;
  /** True while the avatar crop editor is open: the preview then stops being sticky. */
  cropActive: boolean;
  bannerDraft: BannerDraft | null;
  bannerScope: BannerScope | null;
  bannerError: string | null;
  onBannerChange: (value: BannerDraft, scope: BannerScope) => boolean;
  bannerLoading: boolean;
  bannerLoadError: string | null;
  bannerRemoving: boolean;
  onBannerLoad: (force?: boolean) => Promise<void>;
  onBannerRemove: () => void;
  onBannerDiscard: () => void;
  onBannerDeselect: () => void;
  previewAsFriend: boolean;
  onPreviewChange: (value: boolean) => void;
  friendPreview: (run: CardEffectRun | null) => ReactNode;
  previewAvailable: boolean;
  saveError: string | null;
  publicationPending: boolean;
  onManageSharing: () => void;
}) {
  const [panel, setPanel] = useState<Panel>("about");
  const [stylePanel, setStylePanel] = useState<"scene" | "frame" | "details" | "motion">("scene");
  const [motionRun, setMotionRun] = useState<CardEffectRun | null>(null);
  const motionEntry = useRef(false);
  const motionToken = useRef(0);
  // The entry animation replays on a section only after the learner has switched sections, so the first section does
  // not animate twice (the whole panel already rose in). A choice inside a section never changes its class or display.
  const [sectionsAnimate, setSectionsAnimate] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [draft, setDraft] = useState(localDraft ?? saved);
  const [dirty, setDirty] = useState(localDraft !== null);
  const [baseRevision, setBaseRevision] = useState(revision);
  const [baseDecoration, setBaseDecoration] = useState(JSON.stringify(saved));
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [bannerCropActive, setBannerCropActive] = useState(false);
  const hasBase = useRef(loaded);
  const onDraftRef = useRef(onDraft);
  onDraftRef.current = onDraft;
  const bannerDirty =
    accountMode &&
    (bannerRemoving ||
      Boolean(bannerDraft?.selected && (!bannerDraft.id || bannerDraft.id !== saved.bannerId)));
  const pending = dirty || bannerDirty;
  const savedKey = JSON.stringify(saved);
  const draftKey = JSON.stringify(draft);
  useEffect(() => {
    if (!loaded) return;
    if (!hasBase.current || !pending || savedKey === baseDecoration) {
      hasBase.current = true;
      setBaseRevision(revision);
      setBaseDecoration(savedKey);
      if (!pending) setDraft(JSON.parse(savedKey) as FriendDecoration);
    }
    if (accountMode && draftKey === savedKey && dirty && !bannerDirty) {
      setDirty(false);
      setBaseRevision(revision);
      onDraftRef.current(null);
    }
  }, [
    revision,
    loaded,
    savedKey,
    draftKey,
    dirty,
    pending,
    bannerDirty,
    accountMode,
    baseDecoration,
  ]);
  const resolved = resolveDeco(draft, badges);
  useEffect(() => {
    if (!motionReady || motionEntry.current || (!dirty && draftKey !== savedKey)) return;
    motionEntry.current = true;
    setMotionRun(cardEffectRun(resolved.fx, ++motionToken.current));
  }, [motionReady, dirty, draftKey, savedKey, resolved.fx]);
  const changedElsewhere =
    accountMode && loaded && pending && revision !== baseRevision && savedKey !== baseDecoration;
  const selectedPins = resolved.pin?.split(",") ?? [];
  const sectionClass = sectionsAnimate ? "pane-in" : undefined;
  const stateText = previewAsFriend
    ? "As your friends see it"
    : !accountMode
      ? "Kept on this device"
      : saving
        ? "Saving…"
        : pending
          ? "Unsaved changes"
          : "Saved";
  const earned = BADGES.filter((badge) => Boolean(badges[badge.id]));
  const lockedBadges = BADGES.filter((badge) => !badges[badge.id]);
  const change = (next: FriendDecoration) => {
    if (disabled || saving) return;
    setDraft(next);
    setDirty(true);
    setNotice(null);
    onPreviewChange(false);
    onDraft(next);
  };
  const discard = () => {
    setStatusError(null);
    if (accountMode) onBannerDiscard();
    setDraft(saved);
    setDirty(false);
    setBaseRevision(revision);
    setBaseDecoration(savedKey);
    onDraft(null);
    onPreviewChange(false);
    setNotice(accountMode ? "Back to your saved look." : "Back to the original look.");
  };
  const uploadSelected = !bannerRemoving && Boolean(bannerDraft?.selected || draft.bannerId);
  const uploadEditor = (
    <BannerEditor
      key={bannerScope ? `${bannerScope.uid ?? "local"}:${bannerScope.generation}` : "waiting"}
      draft={bannerDraft}
      scope={bannerScope}
      disabled={disabled || saving}
      storageError={bannerError}
      active={panel === "style" && stylePanel === "scene"}
      accountMode={accountMode}
      loading={bannerLoading}
      loadError={bannerLoadError}
      removing={bannerRemoving}
      onLoad={onBannerLoad}
      onRemove={() => {
        onBannerRemove();
        const { bannerId: _upload, ...rest } = draft;
        change(rest);
      }}
      onChange={(value, scope) => {
        onPreviewChange(false);
        return onBannerChange(value, scope);
      }}
      onCropActive={setBannerCropActive}
    />
  );
  const bannerChoices = [
    { index: undefined as number | undefined, name: "Quiet ink", url: null as string | null },
    ...scenes.slice(0, 4).map((scene, index) => ({ index, name: scene.name, url: scene.url })),
  ];
  return (
    <div className="card-studio">
      <div className="card-studio-side">
        <aside
          className="card-studio-preview pane-in rounded-2xl"
          aria-label="Card preview"
          data-expanded={expanded}
          data-crop={cropActive || bannerCropActive}
        >
          <div className="studio-preview-bar">
            <div className="studio-preview-heading">
              <span className="studio-eyebrow">
                {previewAsFriend ? "Published view" : "Your calling card"}
              </span>
              <span className="studio-preview-state" role="status">
                {stateText}
              </span>
            </div>
            <div className="studio-preview-tools">
              <label className="studio-preview-switch">
                <Eye aria-hidden="true" className="size-3.5" />
                <span>Friend view</span>
                <input
                  type="checkbox"
                  role="switch"
                  checked={previewAsFriend}
                  disabled={!previewAvailable}
                  onChange={(event) => onPreviewChange(event.target.checked)}
                  aria-label="Preview the last confirmed card your friends see"
                />
              </label>
              <button
                type="button"
                className="studio-preview-toggle"
                aria-expanded={expanded}
                aria-controls="studio-card-preview"
                aria-label={expanded ? "Show the compact card" : "Show the full card"}
                title={expanded ? "Show the compact card" : "Show the full card"}
                onClick={() => setExpanded((open) => !open)}
              >
                {expanded ? (
                  <ChevronUp aria-hidden="true" className="size-4" />
                ) : (
                  <ChevronDown aria-hidden="true" className="size-4" />
                )}
              </button>
            </div>
          </div>
          <div id="studio-card-preview">
            {previewAsFriend
              ? friendPreview(motionRun)
              : renderPreview(draft, pending, bannerRemoving ? null : bannerDraft, motionRun)}
          </div>
          {!previewAsFriend && bannerDirty && (
            <p className="px-4 pb-3 text-xs text-muted-foreground">
              On this device · friends still see your saved banner
            </p>
          )}
          <div className="studio-card-caption">
            <p>Your own small corner of Kiroku.</p>
            <span lang="ja">一歩ずつ · One step at a time</span>
          </div>
        </aside>
        {cardLinks && (
          <nav
            className="card-studio-links pane-in"
            style={{ animationDelay: "60ms" }}
            aria-label="Study shortcuts"
          >
            {cardLinks}
          </nav>
        )}
        {circleInvite}
      </div>

      <section
        className="card-studio-editor glass-panel-strong pane-in rounded-2xl"
        style={{ animationDelay: "60ms" }}
        aria-label="Edit your card"
      >
        <div className="studio-editor-heading">
          <p className="social-kicker">THE CARD STUDIO</p>
          <h2>Make it yours.</h2>
          <p>A familiar face. A favourite scene. A few things that feel like you.</p>
        </div>
        <div className="studio-section-picker" role="group" aria-label="Card editor section">
          {PANELS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={panel === id}
              aria-controls={`studio-section-${id}`}
              onClick={() => {
                setPanel(id);
                setSectionsAnimate(true);
                onPreviewChange(false);
              }}
            >
              <Icon aria-hidden="true" className="size-4" />
              {label}
            </button>
          ))}
        </div>

        <div
          className="studio-editor-content"
          onFocusCapture={() => {
            if (previewAsFriend) onPreviewChange(false);
          }}
        >
          <div id="studio-section-about" hidden={panel !== "about"} className={sectionClass}>
            {identityEditor}
            <fieldset disabled={disabled || saving} className="studio-fieldset">
              <legend className="studio-field-label">Study tag</legend>
              <p className="studio-field-hint">A small hint of what you are learning.</p>
              <div className="studio-chip-row" role="group" aria-label="Study tag">
                <button
                  type="button"
                  className="studio-chip"
                  aria-pressed={!draft.tg}
                  onClick={() => {
                    const { tg: _old, ...rest } = draft;
                    change(rest);
                  }}
                >
                  None
                </button>
                {FRIEND_TAGS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className="studio-chip"
                    aria-pressed={draft.tg === id}
                    onClick={() => change({ ...draft, tg: id })}
                  >
                    {FRIEND_TAG_LABELS[id]}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset disabled={disabled || saving} className="studio-fieldset">
              <legend className="studio-field-label">A note from you</legend>
              <p className="studio-field-hint">
                What are you learning, reading, or looking forward to?
              </p>
              <label className="sr-only" htmlFor="card-status-text">
                Status
              </label>
              <input
                id="card-status-text"
                placeholder="One page closer, one day at a time…"
                type="text"
                value={draft.statusText ?? ""}
                aria-describedby="card-status-count card-status-error"
                aria-invalid={Boolean(statusError)}
                className="mt-2 min-h-11 w-full min-w-0 rounded-lg border border-border bg-glass/60 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-ring"
                onChange={(event) => {
                  const raw = event.target.value;
                  if (
                    [...raw].some((char) => {
                      const n = char.charCodeAt(0);
                      return (n < 32 && n !== 9 && n !== 10 && n !== 13) || (n >= 127 && n <= 159);
                    })
                  ) {
                    setStatusError("Use plain text without control characters.");
                    return;
                  }
                  const text = normalizeStatusInput(raw);
                  if (!validStatusInput(text)) {
                    setStatusError(
                      `Use at most ${MAX_STATUS_LENGTH} characters. Some emoji count as more than one.`,
                    );
                    return;
                  }
                  setStatusError(null);
                  const { sb: _preset, statusText: _text, ...rest } = draft;
                  change(text ? { ...rest, statusText: text } : rest);
                }}
              />
              <p
                id="card-status-count"
                className="mt-1 text-right text-xs text-muted-foreground"
                aria-live="polite"
              >
                {(draft.statusText ?? "").length}/{MAX_STATUS_LENGTH}
              </p>
              <p
                id="card-status-error"
                role={statusError ? "alert" : undefined}
                className="mt-1 text-xs text-destructive"
              >
                {statusError}
              </p>
              <details className="studio-status-presets">
                <summary>
                  Or choose a little note <ChevronDown aria-hidden="true" className="size-3.5" />
                </summary>
                <div className="studio-status-options" role="group" aria-label="Card status">
                  <button
                    type="button"
                    className="studio-status"
                    aria-pressed={!draft.sb && !draft.statusText}
                    onClick={() => {
                      const { sb: _old, statusText: _text, ...rest } = draft;
                      setStatusError(null);
                      change(rest);
                    }}
                  >
                    Clear<span aria-hidden="true">—</span>
                  </button>
                  {FRIEND_STATUSES.map((id) => (
                    <button
                      key={id}
                      type="button"
                      className="studio-status"
                      aria-pressed={draft.sb === id}
                      onClick={() => {
                        const { statusText: _text, ...rest } = draft;
                        setStatusError(null);
                        change({ ...rest, sb: id });
                      }}
                    >
                      {FRIEND_STATUS_LABELS[id]}
                      {draft.sb === id && <Check aria-hidden="true" className="size-4 shrink-0" />}
                    </button>
                  ))}
                </div>
              </details>
            </fieldset>
          </div>

          <div id="studio-section-style" hidden={panel !== "style"} className={sectionClass}>
            <div className="studio-chip-row mb-6" role="group" aria-label="Style category">
              {(
                [
                  ["scene", "Cover scene"],
                  ["frame", "Avatar frame"],
                  ["details", "Finishing touches"],
                  ["motion", "Motion"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className="studio-chip"
                  aria-pressed={stylePanel === id}
                  onClick={() => setStylePanel(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <fieldset
              hidden={stylePanel !== "scene"}
              disabled={disabled || saving}
              className="studio-fieldset"
            >
              <legend className="studio-field-label">Banner</legend>
              <p className="studio-field-hint">A little atmosphere behind your name.</p>
              {uploadSelected && uploadEditor}
              <div className="studio-scene-grid">
                {bannerChoices.map((scene) => {
                  const selected = !uploadSelected && draft.bk === scene.index;
                  return (
                    <button
                      key={scene.index ?? "flat"}
                      type="button"
                      className={`studio-scene ${scene.url ? "" : "studio-scene-ink"}`}
                      aria-pressed={selected}
                      onClick={() => {
                        onBannerDeselect();
                        const { bannerId: _upload, bk: _old, ...rest } = draft;
                        change(scene.index === undefined ? rest : { ...rest, bk: scene.index });
                      }}
                    >
                      {scene.url ? (
                        <img src={scene.url} alt="" loading="lazy" />
                      ) : (
                        <span aria-hidden="true" className="studio-ink-mark">
                          記
                        </span>
                      )}
                      <span className="studio-scene-name">{scene.name}</span>
                      {selected && (
                        <span className="studio-choice-check">
                          <Check aria-hidden="true" className="size-3" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {!uploadSelected && uploadEditor}
            </fieldset>

            <div hidden={stylePanel !== "frame"}>
              <DecorationCollection
                slot="frame"
                label="Avatar frame"
                hint="Make it yours with an everyday frame, or earn a keepsake through study."
                selected={draft.fr}
                badges={badges}
                disabled={disabled || saving}
                onSelect={(fr) => change({ ...draft, fr })}
                thumbnail={(id) => (
                  <Frame frame={id}>
                    <span aria-hidden="true" className="profile-avatar studio-frame-sample">
                      記
                    </span>
                  </Frame>
                )}
              />
            </div>
            <div hidden={stylePanel !== "details"}>
              <DecorationCollection
                slot="border"
                label="Card border"
                hint="A quiet edge around your card."
                selected={draft.border ?? "none"}
                badges={badges}
                disabled={disabled || saving}
                onSelect={(border) => {
                  const { border: _old, ...rest } = draft;
                  change(border === "none" ? rest : { ...rest, border });
                }}
                thumbnail={(id) => <OrnamentSample border={id} />}
              />
              <DecorationCollection
                slot="charm"
                label="Little detail"
                hint="One small finishing touch."
                selected={draft.charm ?? "none"}
                badges={badges}
                disabled={disabled || saving}
                onSelect={(charm) => {
                  const { charm: _old, ...rest } = draft;
                  change(charm === "none" ? rest : { ...rest, charm });
                }}
                thumbnail={(id) => <OrnamentSample charm={id} />}
              />
            </div>
            <div hidden={stylePanel !== "motion"}>
              <DecorationCollection
                slot="effect"
                label="Motion"
                hint="Living atmosphere and edge flourishes for your calling card."
                selected={draft.fx}
                badges={badges}
                disabled={disabled || saving}
                onSelect={(fx) => {
                  if (disabled || saving || fx === draft.fx) return;
                  change({ ...draft, fx });
                  motionEntry.current = true;
                  setMotionRun(cardEffectRun(fx, ++motionToken.current));
                }}
                onReplay={() => {
                  if (disabled || saving) return;
                  onPreviewChange(false);
                  motionEntry.current = true;
                  setMotionRun(cardEffectRun(resolved.fx, ++motionToken.current));
                }}
                thumbnail={(id) => <EffectSample effect={id} />}
              />
            </div>
          </div>

          <div id="studio-section-badges" hidden={panel !== "badges"} className={sectionClass}>
            {rankLine && <div className="studio-rank-block">{rankLine}</div>}
            <fieldset disabled={disabled || saving} className="studio-fieldset">
              <legend className="studio-field-label">Pinned badges</legend>
              <p className="studio-field-hint">
                Pin up to three badges. Select a pinned badge to remove it.
              </p>
              <div
                className="studio-pin-slots"
                aria-label={`${selectedPins.length} of 3 badges pinned`}
              >
                {[0, 1, 2].map((index) => {
                  const id = selectedPins[index];
                  return (
                    <span key={index} className="studio-pin-slot" aria-hidden="true">
                      {id ? <BadgeArt id={id} className="size-9" /> : <span>＋</span>}
                    </span>
                  );
                })}
              </div>
              {earned.length === 0 && (
                <p className="studio-empty-note">
                  Your first badge will find a home here. Keep studying at your own pace.
                </p>
              )}
              <div className="studio-badge-grid">
                {earned.map((badge) => {
                  const selected = selectedPins.includes(badge.id);
                  const full = selectedPins.length >= 3 && !selected;
                  return (
                    <button
                      key={badge.id}
                      type="button"
                      className="studio-badge-choice"
                      aria-pressed={selected}
                      aria-disabled={full}
                      title={
                        full ? "Unpin another badge to make room." : `${badge.how} Select to pin.`
                      }
                      onClick={() => {
                        if (full) return;
                        const next = selected
                          ? selectedPins.filter((id) => id !== badge.id)
                          : [...selectedPins, badge.id];
                        const { pin: _old, ...rest } = draft;
                        change(next.length ? { ...rest, pin: next.join(",") } : rest);
                      }}
                    >
                      <BadgeArt id={badge.id} className="size-12 shrink-0" />
                      <span className="studio-choice-name">{badge.name}</span>
                      <span className="studio-choice-caption">
                        {selected
                          ? "Pinned"
                          : full
                            ? "All three places filled"
                            : `Earned ${formatDay(badges[badge.id] ?? today, today)}`}
                      </span>
                      {selected && (
                        <Check aria-hidden="true" className="studio-badge-tick size-4" />
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            {lockedBadges.length > 0 && (
              <details className="studio-unlock-list">
                <summary>
                  Still to discover <span>{lockedBadges.length}</span>
                </summary>
                <ul>
                  {lockedBadges.map((badge) => (
                    <li key={badge.id}>
                      <BadgeArt id={badge.id} className="size-8 shrink-0 opacity-40 grayscale" />
                      <span>
                        <span className="block text-sm">{badge.name}</span>
                        <span className="text-xs text-muted-foreground">{badge.how}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        </div>

        <footer className="studio-savebar">
          {publicationPending && (
            <p role="status" className="studio-inline-message text-xs text-muted-foreground">
              Your saved look is private for now. Sharing is on; your card and banner will appear
              when this device's progress is ready.
            </p>
          )}
          {changedElsewhere && (
            <div className="studio-inline-message">
              <p>Your saved look changed on another device.</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {decorationDefinition("frame", saved.fr)?.name ?? "Quiet ink"} ·{" "}
                {saved.bannerId
                  ? "Uploaded banner"
                  : saved.bk === undefined
                    ? "Quiet ink"
                    : (scenes[saved.bk]?.name ?? "Quiet ink")}
                {saved.tg ? ` · ${FRIEND_TAG_LABELS[saved.tg]}` : ""}
                {saved.statusText
                  ? ` · ${saved.statusText}`
                  : saved.sb
                    ? ` · ${FRIEND_STATUS_LABELS[saved.sb]}`
                    : ""}
              </p>
              <button
                type="button"
                className="studio-text-button"
                disabled={disabled || saving}
                onClick={() => {
                  setBaseRevision(revision);
                  setBaseDecoration(savedKey);
                  setNotice("Draft kept. Save to apply it to the current look.");
                }}
              >
                Keep my draft instead
              </button>
            </div>
          )}
          {saveError && (
            <p role="alert" className="studio-inline-message text-destructive">
              {saveError}
            </p>
          )}
          <div className="studio-savebar-row">
            <p className="studio-savebar-hint">
              {accountMode
                ? "Saving your look does not turn sharing on."
                : "Your look stays on this device. Sharing is a separate choice."}
            </p>
            {pending && (
              <button
                type="button"
                className="studio-button studio-button-quiet"
                disabled={disabled || saving}
                onClick={discard}
              >
                {accountMode ? "Discard" : "Reset look"}
              </button>
            )}
            {accountMode && (
              <button
                type="button"
                className="studio-button studio-button-primary"
                disabled={
                  disabled ||
                  saving ||
                  !loaded ||
                  !pending ||
                  changedElsewhere ||
                  Boolean(statusError)
                }
                onClick={async () => {
                  setSaving(true);
                  try {
                    const ok = await onSave(draft, baseRevision);
                    if (ok) {
                      setDirty(false);
                      onDraft(null);
                      setNotice(null);
                    } else
                      setNotice(
                        "Couldn't save your look. Your draft is kept here. Check Friends & sharing, then try again.",
                      );
                  } catch {
                    setNotice(
                      "Couldn't save your look. Your draft is kept on this device. Try again in a moment.",
                    );
                  } finally {
                    setSaving(false);
                  }
                }}
              >
                {saving ? "Saving…" : "Save look"}
              </button>
            )}
          </div>
          {accountMode && !loaded && (
            <p className="mt-2 text-xs text-muted-foreground">
              Reconnect and refresh your sharing settings to save this look.
            </p>
          )}
          {notice && (
            <p role="status" className="mt-2 text-xs text-muted-foreground">
              {notice}
            </p>
          )}
          {(saveError || (accountMode && !loaded)) && (
            <button type="button" className="studio-text-button" onClick={onManageSharing}>
              Open Friends & sharing
            </button>
          )}
        </footer>
      </section>
    </div>
  );
}
