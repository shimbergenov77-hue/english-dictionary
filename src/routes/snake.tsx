import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Gamepad2, Pause, Play, RotateCcw, Trophy, Zap } from "lucide-react";
import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/snake")({ component: SnakePage });

type Point = { x: number; y: number };
type Direction = "up" | "down" | "left" | "right";
type Difficulty = "easy" | "normal" | "hard";
type GameState = {
  snake: Point[];
  food: Point;
  score: number;
  level: number;
  playing: boolean;
  gameOver: boolean;
  won: boolean;
};

const SIZE = 18;
const TARGET = 5;
const SPEED: Record<Difficulty, number> = { easy: 175, normal: 125, hard: 85 };
const VECTORS: Record<Direction, Point> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};
const OPPOSITE: Record<Direction, Direction> = {
  up: "down", down: "up", left: "right", right: "left",
};

function obstaclesFor(level: number): Point[] {
  if (level < 4) return [];
  const patterns: Point[][] = [
    [{ x: 5, y: 5 }, { x: 12, y: 12 }, { x: 5, y: 12 }, { x: 12, y: 5 }],
    [{ x: 4, y: 8 }, { x: 5, y: 8 }, { x: 12, y: 8 }, { x: 13, y: 8 }],
    [{ x: 8, y: 4 }, { x: 8, y: 5 }, { x: 8, y: 12 }, { x: 8, y: 13 }],
    [{ x: 4, y: 4 }, { x: 5, y: 4 }, { x: 12, y: 13 }, { x: 13, y: 13 }],
  ];
  return patterns[(level - 4) % patterns.length];
}

function randomFood(snake: Point[], obstacles: Point[]): Point {
  const free: Point[] = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (!snake.some((p) => p.x === x && p.y === y) &&
          !obstacles.some((p) => p.x === x && p.y === y)) free.push({ x, y });
    }
  }
  return free[Math.floor(Math.random() * free.length)] ?? { x: 15, y: 15 };
}

function initialGame(): GameState {
  const snake = [{ x: 8, y: 9 }, { x: 7, y: 9 }, { x: 6, y: 9 }];
  return { snake, food: randomFood(snake, []), score: 0, level: 1, playing: false, gameOver: false, won: false };
}

function SnakePage() {
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [game, setGame] = useState<GameState>(initialGame);
  const [best, setBest] = useState(0);
  const directionRef = useRef<Direction>("right");

  useEffect(() => {
    try { setBest(Number(localStorage.getItem("snake-evolution-best") || 0)); } catch { /* storage may be unavailable */ }
  }, []);

  useEffect(() => {
    try {
      if (game.score > best) {
        setBest(game.score);
        localStorage.setItem("snake-evolution-best", String(game.score));
      }
    } catch { /* storage may be unavailable */ }
  }, [game.score, best]);

  const start = useCallback(() => {
    directionRef.current = "right";
    setGame({ ...initialGame(), playing: true });
  }, []);

  const changeDirection = useCallback((next: Direction) => {
    if (OPPOSITE[directionRef.current] === next) return;
    directionRef.current = next;
    setGame((current) => current.playing ? current : current);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const keys: Record<string, Direction> = {
        ArrowUp: "up", w: "up", W: "up",
        ArrowDown: "down", s: "down", S: "down",
        ArrowLeft: "left", a: "left", A: "left",
        ArrowRight: "right", d: "right", D: "right",
      };
      const next = keys[event.key];
      if (next) {
        event.preventDefault();
        changeDirection(next);
      }
      if (event.code === "Space") {
        event.preventDefault();
        setGame((current) => current.gameOver || current.won ? current : { ...current, playing: !current.playing });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [changeDirection]);

  useEffect(() => {
    if (!game.playing) return;
    const timer = window.setInterval(() => {
      setGame((current) => {
        if (!current.playing) return current;
        const direction = directionRef.current;
        const vector = VECTORS[direction];
        const head = { x: current.snake[0].x + vector.x, y: current.snake[0].y + vector.y };
        const obstacles = obstaclesFor(current.level);
        const ate = head.x === current.food.x && head.y === current.food.y;
        const body = ate ? current.snake : current.snake.slice(0, -1);
        const hitWall = head.x < 0 || head.y < 0 || head.x >= SIZE || head.y >= SIZE;
        const hitBody = body.some((p) => p.x === head.x && p.y === head.y);
        const hitObstacle = obstacles.some((p) => p.x === head.x && p.y === head.y);
        if (hitWall || hitBody || hitObstacle) {
          return { ...current, playing: false, gameOver: true };
        }

        const snake = [head, ...current.snake];
        if (!ate) snake.pop();
        const score = current.score + (ate ? 1 : 0);
        const nextLevel = Math.min(20, Math.floor(score / TARGET) + 1);
        const won = score >= 20 * TARGET;
        const food = ate ? randomFood(snake, obstaclesFor(nextLevel)) : current.food;
        return {
          ...current,
          snake,
          food,
          score,
          level: nextLevel,
          playing: won ? false : current.playing,
          won,
        };
      });
    }, SPEED[difficulty] - Math.min(game.level - 1, 10) * 4);
    return () => window.clearInterval(timer);
  }, [game.playing, game.level, difficulty]);

  const obstacles = obstaclesFor(game.level);
  const progress = (game.score % TARGET) / TARGET * 100;
  const status = game.won ? "Победа!" : game.gameOver ? "Игра окончена" : game.playing ? "В игре" : "Готов к старту";

  return (
    <AppShell>
      <div className="space-y-6">
        <section className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-5 py-7 text-white sm:px-8 sm:py-9">
          <div className="pointer-events-none absolute -right-12 -top-20 size-64 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="relative flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
                <Gamepad2 size={14} /> Arcade mode
              </span>
              <h1 className="mt-4 font-display text-4xl sm:text-5xl">Snake <span className="text-emerald-400">Evolution</span></h1>
              <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">Собирай энергию, проходи уровни и устанавливай новые рекорды.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Best score</p>
              <p className="mt-1 flex items-center gap-2 font-display text-3xl text-white"><Trophy size={20} className="text-amber-300" /> {best}</p>
            </div>
          </div>
        </section>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
          <section className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Current run</p>
                <p className="font-display text-2xl text-slate-900">Level {game.level} <span className="text-slate-300">/ 20</span></p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${game.gameOver ? "bg-rose-50 text-rose-700" : game.won ? "bg-emerald-50 text-emerald-700" : "bg-indigo-50 text-indigo-700"}`}>{status}</span>
            </div>

            <div className="relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-2xl border border-slate-800 bg-[#07111d] p-2 shadow-inner">
              <div className="grid h-full w-full gap-[2px]" style={{ gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${SIZE}, minmax(0, 1fr))` }}>
                {Array.from({ length: SIZE * SIZE }, (_, index) => {
                  const x = index % SIZE;
                  const y = Math.floor(index / SIZE);
                  const snakeIndex = game.snake.findIndex((p) => p.x === x && p.y === y);
                  const isFood = game.food.x === x && game.food.y === y;
                  const isObstacle = obstacles.some((p) => p.x === x && p.y === y);
                  return (
                    <div key={index} className={`relative rounded-[3px] ${snakeIndex === 0 ? "bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,0.85)]" : snakeIndex > 0 ? "bg-emerald-500" : isFood ? "bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)]" : isObstacle ? "bg-slate-600" : "bg-[#101f30]"}`}>
                      {isFood ? <span className="absolute inset-[22%] rounded-full bg-amber-100" /> : null}
                      {snakeIndex === 0 ? <span className="absolute right-[18%] top-[20%] size-[18%] rounded-full bg-slate-900" /> : null}
                    </div>
                  );
                })}
              </div>
              {!game.playing && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/65 p-5 text-center backdrop-blur-[2px]">
                  <div className="max-w-xs">
                    <p className="font-display text-3xl text-white">{game.won ? "Ты прошёл игру!" : game.gameOver ? "Попробуй ещё раз" : "Готов начать?"}</p>
                    <p className="mt-2 text-sm text-slate-300">{game.won ? "Все 20 уровней завершены." : game.gameOver ? "Столкновение завершило раунд." : "Собирай жёлтые сферы и не врезайся в стены."}</p>
                    <button onClick={start} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-400 px-5 font-bold text-slate-950 transition hover:bg-emerald-300">
                      <Play size={17} /> {game.gameOver || game.won ? "Играть снова" : "Начать игру"}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mx-auto mt-4 flex max-w-[520px] items-center justify-between gap-3">
              <p className="text-xs text-slate-500">Управление: стрелки / WASD</p>
              <div className="flex gap-2">
                <button onClick={() => setGame((g) => g.gameOver || g.won ? g : { ...g, playing: !g.playing })} disabled={game.gameOver || game.won} aria-label={game.playing ? "Пауза" : "Продолжить"} className="inline-flex size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 disabled:opacity-40">
                  {game.playing ? <Pause size={17} /> : <Play size={17} />}
                </button>
                <button onClick={start} aria-label="Перезапустить" className="inline-flex size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700"><RotateCcw size={17} /></button>
              </div>
            </div>

            <div className="mx-auto mt-4 grid max-w-44 grid-cols-3 gap-2 sm:hidden">
              <span />
              <ControlButton label="Вверх" onClick={() => changeDirection("up")}><ArrowUp /></ControlButton>
              <span />
              <ControlButton label="Влево" onClick={() => changeDirection("left")}><ArrowLeft /></ControlButton>
              <ControlButton label="Вниз" onClick={() => changeDirection("down")}><ArrowDown /></ControlButton>
              <ControlButton label="Вправо" onClick={() => changeDirection("right")}><ArrowRight /></ControlButton>
            </div>
          </section>

          <aside className="space-y-4">
            <section className="rounded-3xl border border-slate-200 bg-white p-5">
              <h2 className="font-display text-xl text-slate-900">Статистика</h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Stat label="Очки" value={game.score} />
                <Stat label="Уровень" value={game.level} />
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-xs font-semibold text-slate-500"><span>До следующего уровня</span><span>{game.score % TARGET}/{TARGET}</span></div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${game.won ? 100 : progress}%` }} /></div>
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-5">
              <h2 className="font-display text-xl text-slate-900">Сложность</h2>
              <p className="mt-1 text-sm text-slate-500">Выбери скорость перед стартом.</p>
              <div className="mt-4 space-y-2">
                {([
                  ["easy", "Easy", "Спокойный темп"],
                  ["normal", "Normal", "Стандартная скорость"],
                  ["hard", "Hard", "Для быстрой реакции"],
                ] as [Difficulty, string, string][]).map(([value, label, hint]) => (
                  <button key={value} onClick={() => { setDifficulty(value); directionRef.current = "right"; setGame(initialGame()); }} className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${difficulty === value ? "border-emerald-300 bg-emerald-50 ring-2 ring-emerald-100" : "border-slate-200 hover:bg-slate-50"}`}>
                    <span><span className="block text-sm font-bold text-slate-800">{label}</span><span className="text-xs text-slate-500">{hint}</span></span>
                    {difficulty === value ? <Zap size={17} className="text-emerald-600" /> : null}
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-indigo-100 bg-indigo-50/70 p-5">
              <h2 className="font-display text-lg text-indigo-950">Как играть</h2>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-indigo-900/80">
                <li>• Собирай жёлтые сферы — +1 очко.</li>
                <li>• Каждые 5 очков открывается новый уровень.</li>
                <li>• С 4-го уровня появляются препятствия.</li>
                <li>• Столкновение со стеной или собой завершает игру.</li>
              </ul>
            </section>
            <Link to="/" className="block rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-600 hover:bg-slate-50">← Вернуться в словарь</Link>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs font-semibold text-slate-500">{label}</p><p className="mt-1 font-display text-2xl tabular-nums text-slate-900">{value}</p></div>;
}

function ControlButton({ children, label, onClick }: { children: React.ReactNode; label: string; onClick: () => void }) {
  return <button aria-label={label} onClick={onClick} className="flex size-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 active:bg-emerald-100">{children}</button>;
}
