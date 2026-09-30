// 与共享后端 _shared/seedance-models.ts 对齐的真实火山模型 ID。
// 后端 resolveSeedanceModel 只认这些 ID；任何别名（如旧的 "seedance-2-pro"）
// 都会被后端静默回落到 Pro，所以前端必须只发送这里的 ID。

export type SeedanceModel = {
  id: string;
  label: string;
  maxDuration: number;
  minDuration: number;
  maxRefs: number;
  resolutions: string[];
};

export const SEEDANCE_2_PRO = "doubao-seedance-2-0-260128";
export const SEEDANCE_2_FAST = "doubao-seedance-2-0-fast-260128";
export const SEEDANCE_2_MINI = "doubao-seedance-2-0-mini-260615";
export const SEEDANCE_2_5 = "doubao-seedance-2-5-260628";

export const SEEDANCE_MODELS: SeedanceModel[] = [
  { id: SEEDANCE_2_PRO, label: "Seedance 2.0 Pro", minDuration: 5, maxDuration: 15, maxRefs: 9, resolutions: ["720p", "1080p"] },
  { id: SEEDANCE_2_FAST, label: "Seedance 2.0 Fast", minDuration: 5, maxDuration: 15, maxRefs: 9, resolutions: ["720p"] },
  { id: SEEDANCE_2_MINI, label: "Seedance 2.0 Mini", minDuration: 5, maxDuration: 15, maxRefs: 9, resolutions: ["720p"] },
  { id: SEEDANCE_2_5, label: "Seedance 2.5", minDuration: 4, maxDuration: 30, maxRefs: 50, resolutions: ["720p", "1080p"] },
];

/**
 * 只有共享后端已部署 2.5 并通过测试后才置为 true。
 * 当前后端 _shared/seedance-models.ts 尚无 2.5，提交会被静默回落到 2.0 Pro，因此隐藏。
 */
export const SEEDANCE_25_BACKEND_READY = false;

export function availableSeedanceModels(backend25Ready = SEEDANCE_25_BACKEND_READY): SeedanceModel[] {
  return SEEDANCE_MODELS.filter((m) => m.id !== SEEDANCE_2_5 || backend25Ready);
}

/** 未知模型直接抛错，绝不回落。 */
export function resolveSeedanceModelStrict(id: string | null | undefined): SeedanceModel {
  const m = SEEDANCE_MODELS.find((x) => x.id === id);
  if (!m) throw new Error(`未知视频模型：${id ?? "(空)"}`);
  return m;
}
