declare namespace planner {
  type Routine = { name: string; desc: string; art: string; sets: string[][] };
  type Step = {
    title: string; cue: string; phase: string; sec: number;
    id?: string; key?: string; target?: string; splitSide?: boolean; namedSide?: string | null;
  };
  const options: Routine[];
  const durations: number[];
  const pressVariants: string[];
  function fmt(seconds: number): string;
  function sideAt(step: Step, seconds: number): string | null | undefined;
  function actionLabel(step: Step, label: string): string;
  function variations(key: string, routine: Routine): string[];
  function makePlan(input: {
    routine: Routine; duration: number; floor: boolean; choices: Map<string, number>; press?: string;
  }): Step[];
}
export = planner;
