import { Component, createMemo, createSignal, For, Match, Switch } from "solid-js";
import styles from "./App.module.css";
import HitPattern, { getHitName, hitPattern } from "./components/HitPattern";

function applyHit(val: number, result: number[], target: number): number {
  const newTarget = target + val;
  result.push(val);
  return newTarget;
}

function dfsMinHits(target: number): number[] | null {
  let best: number[] | null = null;
  const visited = new Map<number, number>();

  function dfs(current: number, path: number[]) {
    if (current === 0) {
      if (best === null || path.length < best.length) {
        best = [...path];
      }
      return;
    }

    if (visited.has(current) && visited.get(current)! <= path.length) {
      return;
    }
    visited.set(current, path.length);

    for (let i = 0; i < hitPattern.length; i++) {
      const next = current + hitPattern[i];
      if (next < -50 || next > 50) continue;
      dfs(next, [...path, hitPattern[i]]);
    }
  }

  dfs(target, []);
  return best;
}

const App: Component = () => {
  const [history, setHistory] = createSignal<number[]>([]);
  const [inputValue, setInputValue] = createSignal<number>(0);
  const [sumValue, setSumValue] = createSignal<number>(0);
  const [patternResult, setPatternResult] = createSignal<number[] | null>(null);

  const handlePress = (value: number) => {
    setHistory((prev) => {
      const updated = [...prev, value];
      return updated.slice(-3);
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
  }

  const handleCalculate = () => {
    let target = -inputValue();
    const h = history();

    const stackOrder = [...h].reverse();
    const result: number[] = [];

    stackOrder.forEach(val => {
      target = applyHit(val, result, target);
    });

    let shrinks = 0;

    while (target < 0) {
      target += 16;
      shrinks += 1;
    }

    const chosen = dfsMinHits(target);

    if (chosen) {
      chosen.forEach(val => {
        target = applyHit(val, result, target);
      });
    }

    while (shrinks != 0) {
      shrinks -= 1;
      result.push(16);
    }

    setSumValue(target);
    setPatternResult(result);
  };

  return (
    <div class={styles.App}>
      {/* Last 3 hits (left being the latest) */}
      <div class={styles.history}>
        <For each={[...history()].reverse()}>
          {(val) => (
            <button class={styles.historyBtn}>
              {getHitName(val)}
            </button>
          )}
        </For>
      </div>

      {/* Button Grid */}
      <div class={styles.grid}>
        <div class={styles.grid}>
          <div class={styles.leftGrid}>
            {[-3, -6, -9, -15].map((val) => (
              <HitPattern value={val} onClick={() => handlePress(val)} />
            ))}
          </div>
          <div class={styles.rightGrid}>
            {[2, 7, 13, 16].map((val) => (
              <HitPattern value={val} onClick={() => handlePress(val)} />
            ))}
          </div>
        </div>
      </div>

      {/* Target input */}
      <div class={styles.bottom}>
        <input
          type="number"
          value={inputValue()}
          onInput={(e) => setInputValue(Number(e.currentTarget.value))}
          class={styles.numberInput}
        />
        <button onClick={handleCalculate} class={styles.calcBtn}>
          Calculate
        </button>
      </div>

      <button onClick={handleClearHistory} class={styles.clearBtn}>
        Clear History
      </button>

      {/* Pattern Result */}
      <div class={styles.result}>
        {patternResult() ? (
          <p>
            Pattern:&nbsp;
            <For each={createMemo(() => {
              const grouped: { val: number; count: number }[] = [];
              const arr = [...patternResult()!].reverse();

              for (const hit of arr) {
                if (grouped.length > 0 && grouped[grouped.length - 1].val === hit) {
                  grouped[grouped.length - 1].count++;
                } else {
                  grouped.push({ val: hit, count: 1 });
                }
              }
              return grouped;
            })()}>
              {(g, i) => (
                <>
                  <a>
                    {getHitName(g.val)}
                    {g.count > 1 ? ` x${g.count}` : ""}
                  </a>
                  {i() < patternResult()!.length - 1 && " + "}
                </>
              )}
            </For>
            {" "} = {sumValue()}
          </p>
        ) : (
          <p>No valid combination found yet.</p>
        )}
      </div>
    </div>
  );
};

export default App;