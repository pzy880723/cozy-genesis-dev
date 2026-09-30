import assert from "node:assert/strict";
import test from "node:test";
import {
  availableSeedanceModels, resolveSeedanceModelStrict,
  SEEDANCE_2_5, SEEDANCE_2_FAST, SEEDANCE_2_PRO, SEEDANCE_25_BACKEND_READY,
} from "../src/api/seedance-models";
import { buildDirectorCreatePayload, buildSurprisePreviewPayload, DEFAULT_DIRECTOR_MODEL } from "../src/api/director-payload";

const SCRIPT = { hook: { duration_s: 10, scene: "门头", action: "推" }, scenes: [], outro: { duration_s: 15, scene: "收", action: "拉" } };

test("defaults are real backend IDs, not legacy aliases", () => {
  assert.equal(DEFAULT_DIRECTOR_MODEL, "doubao-seedance-2-0-260128");
  const b = buildDirectorCreatePayload({ shopId: "s", script: SCRIPT as any, pickedAssets: [], aspect: "9:16", characterMode: "auto" });
  assert.equal(b.model, SEEDANCE_2_PRO);
});
test("unknown / legacy model throws instead of silently falling back", () => {
  assert.throws(() => resolveSeedanceModelStrict("seedance-2-pro"), /未知视频模型/);
  assert.throws(() => buildSurprisePreviewPayload({ shopId: "s", videoType: "store_tour", aspect: "9:16", imageUrls: [], model: "seedance-2-fast" }), /未知视频模型/);
});
test("fast model passes through untouched", () => {
  const b = buildDirectorCreatePayload({ shopId: "s", script: SCRIPT as any, pickedAssets: [], aspect: "9:16", characterMode: "auto", model: SEEDANCE_2_FAST });
  assert.equal(b.model, SEEDANCE_2_FAST);
});
test("duration + ref limits: 2.0 ≤15s/9 refs, 2.5 4–30s/50 refs", () => {
  const p = resolveSeedanceModelStrict(SEEDANCE_2_PRO), n = resolveSeedanceModelStrict(SEEDANCE_2_5);
  assert.equal(p.maxDuration, 15); assert.equal(p.maxRefs, 9);
  assert.equal(n.minDuration, 4); assert.equal(n.maxDuration, 30); assert.equal(n.maxRefs, 50);
});
test("2.5 hidden until backend ready; visible when flag on", () => {
  assert.equal(SEEDANCE_25_BACKEND_READY, false);
  assert.ok(!availableSeedanceModels().some((m) => m.id === SEEDANCE_2_5));
  assert.ok(availableSeedanceModels(true).some((m) => m.id === SEEDANCE_2_5));
});
test("25s surprise request body carries 2.5 id, duration 25", () => {
  const b = buildSurprisePreviewPayload({ shopId: "s", videoType: "store_tour", aspect: "9:16", imageUrls: ["u1"], duration: 25, model: SEEDANCE_2_5 });
  assert.equal(b.model, SEEDANCE_2_5); assert.equal(b.duration, 25);
});
