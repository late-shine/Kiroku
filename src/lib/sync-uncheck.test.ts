import assert from "node:assert/strict";
import test from "node:test";
import {
  baseProgressOf,
  decodeCloud,
  encodeSnapshot,
  freshContext,
  mergeSnapshots,
  planSync,
  sanitizeBaseProgress,
  type BaseProgress,
  type SyncSnapshot,
} from "./sync";
import { runSync, type CloudIO } from "./sync-run";
import type { DayLesson } from "../types/japanese";

// An unchecked day (or un-starred word) must stay unchecked: the merge is three-way against what both sides held after
// the last sync (`BaseProgress`), instead of a union that brings the mark back from the account.

const now = new Date("2026-12-04T12:00:00.000Z");

const lesson = (dayNumber: number): DayLesson => ({
  dayNumber,
  title: `Lesson ${dayNumber}`,
  topic: "Introductions",
  completed: false,
  grammar: [
    {
      title: "です",
      summary: "Polite copula",
      structure: "Noun + です",
      explanation: "Use です to identify something politely.",
      examples: [{ japanese: "学生です。", reading: "がくせいです。", english: "I am a student." }],
    },
  ],
  vocab: [
    {
      id: `d${dayNumber}-1`,
      day: dayNumber,
      japanese: "学生",
      reading: "がくせい",
      meaning: "student",
    },
  ],
  kanji: [
    {
      character: "日",
      meaning: "day; sun",
      strokes: 4,
      onyomi: ["ニチ"],
      kunyomi: ["ひ"],
      compounds: [{ word: "日本", reading: "にほん", meaning: "Japan" }],
    },
  ],
  naturalPhrase: {
    phrase: "よろしくお願いします",
    reading: "よろしくおねがいします",
    meaning: "Nice to meet you",
    context: "After an introduction",
  },
  pattern: "Noun + です",
});

const DAYS = [27, 28, 29, 30];

function snap(completed: number[], mastered: string[] = [], days: number[] = DAYS): SyncSnapshot {
  const decoded = decodeCloud(null);
  assert.ok(decoded.ok);
  return {
    ...decoded.snapshot,
    lessons: days.map(lesson),
    progress: {
      ...decoded.snapshot.progress,
      completedDays: [...completed],
      masteredVocabIds: [...mastered],
    },
  };
}

const linkedCtx = (base: BaseProgress | null) => ({
  ...freshContext(now),
  linked: true,
  baseProgress: base,
});

/** A device the way `useSync` keeps one: its data, plus the base saved at its last good sync. */
class Device {
  base: BaseProgress | null;
  data: SyncSnapshot;
  constructor(data: SyncSnapshot, base: BaseProgress | null) {
    this.data = data;
    this.base = base;
  }
  uncheck(day: number) {
    this.data = snap(
      this.data.progress.completedDays.filter((d) => d !== day),
      this.data.progress.masteredVocabIds,
    );
  }
  check(day: number) {
    this.data = snap(
      [...this.data.progress.completedDays, day],
      this.data.progress.masteredVocabIds,
    );
  }
  unstar(id: string) {
    this.data = snap(
      this.data.progress.completedDays,
      this.data.progress.masteredVocabIds.filter((x) => x !== id),
    );
  }
  get completed() {
    return [...this.data.progress.completedDays].sort((a, b) => a - b);
  }
  get starred() {
    return [...this.data.progress.masteredVocabIds].sort();
  }
  /** An automatic Merge sync against the shared account, as `syncOnce` does it. */
  async sync(cloud: { value: unknown }) {
    const io: CloudIO = {
      read: async () => ({ value: structuredClone(cloud.value), etag: '"e"' }),
      write: async (tree) => {
        cloud.value = structuredClone(tree);
        return true;
      },
    };
    const result = await runSync(io, "merge", () => this.data, linkedCtx(this.base));
    assert.ok(result.ok);
    if (result.plan.replaceDevice) this.data = result.plan.result;
    this.base = result.plan.nextBaseProgress;
  }
}

const startCloud = (completed: number[], mastered: string[] = []) => ({
  value: encodeSnapshot(snap(completed, mastered), now) as unknown,
});

test("the reported bug: a day unchecked on one device stays unchecked after the sync", async () => {
  const cloud = startCloud([27, 28]);
  const base = baseProgressOf(snap([27, 28]));
  const phone = new Device(snap([27, 28]), base);
  const pc = new Device(snap([27, 28]), base);

  phone.uncheck(28);
  await phone.sync(cloud);
  assert.deepEqual(phone.completed, [27], "the phone must not get Day 28 back");
  const stored = decodeCloud(cloud.value);
  assert.ok(stored.ok);
  assert.deepEqual(stored.snapshot.progress.completedDays, [27]);

  await pc.sync(cloud);
  assert.deepEqual(pc.completed, [27], "the other device drops it too");
  await phone.sync(cloud);
  assert.deepEqual(phone.completed, [27], "and it never comes back");
});

test("unchecking on both devices at the same time sticks", async () => {
  const cloud = startCloud([27, 28]);
  const base = baseProgressOf(snap([27, 28]));
  const phone = new Device(snap([27, 28]), base);
  const pc = new Device(snap([27, 28]), base);
  phone.uncheck(28);
  pc.uncheck(28);
  await phone.sync(cloud);
  await pc.sync(cloud);
  await phone.sync(cloud);
  assert.deepEqual(phone.completed, [27]);
  assert.deepEqual(pc.completed, [27]);
});

test("a day checked on another device still arrives, and an uncheck in the same sync still sticks", async () => {
  const cloud = startCloud([27, 28]);
  const base = baseProgressOf(snap([27, 28]));
  const phone = new Device(snap([27, 28]), base);
  const pc = new Device(snap([27, 28]), base);
  pc.check(29);
  await pc.sync(cloud);
  phone.uncheck(28);
  await phone.sync(cloud);
  assert.deepEqual(phone.completed, [27, 29]);
  await pc.sync(cloud);
  assert.deepEqual(pc.completed, [27, 29]);
});

test("an un-starred word stays un-starred, a newly starred one still arrives", async () => {
  const cloud = startCloud([], ["d27-1", "d28-1"]);
  const base = baseProgressOf(snap([], ["d27-1", "d28-1"]));
  const phone = new Device(snap([], ["d27-1", "d28-1"]), base);
  const pc = new Device(snap([], ["d27-1", "d28-1"]), base);
  phone.unstar("d28-1");
  pc.data = snap([], ["d27-1", "d28-1", "d29-1"]);
  await phone.sync(cloud);
  await pc.sync(cloud);
  await phone.sync(cloud);
  assert.deepEqual(phone.starred, ["d27-1", "d29-1"]);
  assert.deepEqual(pc.starred, ["d27-1", "d29-1"]);
});

test("a first meeting (no saved base) is still a plain union", () => {
  const plan = planSync("merge", snap([27]), snap([28]), linkedCtx(null));
  assert.ok(plan.ok);
  assert.deepEqual(plan.result.progress.completedDays, [27, 28]);
  assert.deepEqual(plan.nextBaseProgress.completedDays, [27, 28]);
  const unlinked = planSync("merge", snap([27]), snap([28]), {
    ...freshContext(now),
    baseProgress: baseProgressOf(snap([27, 28])),
  });
  assert.ok(unlinked.ok);
  assert.deepEqual(
    unlinked.result.progress.completedDays,
    [27, 28],
    "an unlinked device ignores any base",
  );
});

test("an emptied device or account is never read as everything unchecked", () => {
  const base = baseProgressOf(snap([27, 28]));
  const emptyDevice = planSync("merge", snap([], [], []), snap([27, 28]), linkedCtx(base));
  assert.ok(emptyDevice.ok);
  assert.deepEqual(emptyDevice.result.progress.completedDays, [27, 28]);
  const emptyCloud = planSync("merge", snap([27, 28]), snap([], [], []), linkedCtx(base));
  assert.ok(emptyCloud.ok);
  assert.deepEqual(emptyCloud.result.progress.completedDays, [27, 28]);
});

test("the second merge keeps a day unchecked while the sync was running", () => {
  const started = snap([27, 28]);
  const plan = planSync("merge", started, snap([27, 28, 29]), linkedCtx(baseProgressOf(started)));
  assert.ok(plan.ok);
  const duringIo = snap([27]); // unchecked Day 28 while the request was in flight
  const applied = mergeSnapshots(duringIo, plan.result, baseProgressOf(started));
  assert.deepEqual(applied.progress.completedDays, [27, 29]);
});

test("use-this-device mirrors the device: another device then drops what it unchecked", async () => {
  const cloud = startCloud([27, 28]);
  const base = baseProgressOf(snap([27, 28]));
  const phone = new Device(snap([27]), base);
  const plan = planSync("use-device", phone.data, snap([27, 28]), linkedCtx(base));
  assert.ok(plan.ok);
  cloud.value = encodeSnapshot(plan.result, now);
  const pc = new Device(snap([27, 28]), base);
  await pc.sync(cloud);
  assert.deepEqual(pc.completed, [27]);
});

test("a saved base is read back safely", () => {
  assert.equal(sanitizeBaseProgress(undefined), null);
  assert.equal(sanitizeBaseProgress({ completedDays: "x" }), null);
  assert.deepEqual(
    sanitizeBaseProgress({
      completedDays: [3, 1, -2, "x", 1.5],
      masteredVocabIds: ["d1-2", "bad", 7],
    }),
    { completedDays: [1, 3], masteredVocabIds: ["d1-2"] },
  );
});
