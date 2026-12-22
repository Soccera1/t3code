import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useMessages } from "gt-react";
import { earnedGoldSticker, sixSevenJoke } from "@t3tools/client-runtime/six-seven";
import { useOwnerWindow } from "../lib/ownerWindow";
import sticker from "../../../../assets/six-seven.svg";
import gold from "../../../../assets/six-seven-gold.svg";

export function SixSevenSendIcon() {
  return (
    <svg
      data-six-seven-send=""
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 9 12 3l8 6" />
      <path d="M10 12H4v9h6v-5H4m10-4h6l-4 9" />
    </svg>
  );
}

const confetti = Array.from({ length: 67 }, (_, index) => {
  const angle = (index * 2 * Math.PI) / 67;
  const radius = 38 + ((index * 17) % 43);
  return {
    digit: index % 2 === 0 ? 6 : 7,
    style: {
      transform: `translate(${Math.cos(angle) * radius}vmax, ${Math.sin(angle) * radius}vmax) rotate(${index % 2 ? 367 : -367}deg)`,
      animationDelay: `${(index * 41) % 235}ms`,
    },
  };
});

export function SixSevenBurst({
  onFinish,
  jackpot = false,
}: {
  onFinish: () => void;
  jackpot?: boolean;
}) {
  const owner = useOwnerWindow();
  return createPortal(
    <div
      aria-hidden
      data-six-seven-burst={jackpot ? "gold" : "regular"}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onFinish();
      }}
    >
      {confetti.map(({ digit, style }) => (
        <i key={style.transform} style={style}>
          {digit}
        </i>
      ))}
      <img src={jackpot ? gold : sticker} alt="" />
      <strong>{jackpot ? "🏆 67 / 67 🏆" : "🫴 6️⃣ 7️⃣ 🫴"}</strong>
    </div>,
    owner.document.body,
  );
}

export function SixSevenHero() {
  const [celebrating, setCelebrating] = useState(false);
  const [index, setIndex] = useState(0);
  const m = useMessages();
  return (
    <>
      <button
        type="button"
        data-six-seven-hero=""
        onClick={() => {
          setIndex((previous) => previous + 1);
          setCelebrating(true);
        }}
      >
        <img src={earnedGoldSticker(index) ? gold : sticker} alt="" draggable={false} />
        <span>{m(sixSevenJoke(index))}</span>
      </button>
      {celebrating && <SixSevenBurst onFinish={() => setCelebrating(false)} />}
    </>
  );
}

export function SixSevenKeys() {
  const [lastDigit, setLastDigit] = useState<6 | 7 | null>(null);
  const [celebrating, setCelebrating] = useState(false);
  return (
    <div data-six-seven-keys={lastDigit ?? 0} dir="ltr">
      <button type="button" onClick={() => setLastDigit(6)}>
        6
      </button>
      <span aria-hidden>🏀</span>
      <button
        type="button"
        onClick={() => {
          if (lastDigit === 6) setCelebrating(true);
          setLastDigit(7);
        }}
      >
        7
      </button>
      {celebrating && <SixSevenBurst onFinish={() => setCelebrating(false)} />}
    </div>
  );
}

const clickStamps = ["6", "7", "67", "🫴", "🏀", "6️⃣", "7️⃣", "🫴"];
const ScoreContext = createContext(0);

export function SixSevenScore() {
  const score = useContext(ScoreContext);
  return (
    <div data-six-seven-score={score} aria-hidden>
      <span>🫴</span>
      <div>
        <i style={{ transform: `scaleX(${score / 67})` }} />
      </div>
      <b>{String(score).padStart(2, "0")} / 67</b>
      <span>🫴</span>
    </div>
  );
}

export function SixSevenReactions({ children }: { children: ReactNode }) {
  const owner = useOwnerWindow();
  const [score, setScore] = useState(0);
  const [hit, setHit] = useState<{ count: number; x: number; y: number } | null>(null);
  const [jackpot, setJackpot] = useState(false);

  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- pointer events in this window include overlays and menus rendered in portals
  useEffect(() => {
    const reducedMotion = owner.matchMedia("(prefers-reduced-motion: reduce)");
    let count = 0;
    const stamp = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      count = (count % 67) + 1;
      setScore(count);
      if (reducedMotion.matches) return;
      if (count === 67) {
        setHit(null);
        setJackpot(true);
        return;
      }
      setHit({
        count,
        x: Math.max(44, Math.min(owner.innerWidth - 44, event.clientX)),
        y: Math.max(92, event.clientY),
      });
    };
    owner.addEventListener("pointerdown", stamp, { capture: true, passive: true });
    return () => owner.removeEventListener("pointerdown", stamp, true);
  }, [owner]);

  const milestone = hit !== null && hit.count % 7 === 0;
  return (
    <>
      <ScoreContext value={score}>{children}</ScoreContext>
      {hit &&
        createPortal(
          <span
            key={hit.count}
            onAnimationEnd={() => setHit(null)}
            aria-hidden
            data-six-seven-stamp={milestone ? "combo" : "single"}
            style={{
              left: hit.x,
              top: hit.y,
              color: hit.count % 2 ? "var(--67-lime)" : "var(--67-purple)",
            }}
          >
            {milestone ? (
              <img src={sticker} alt="" />
            ) : (
              clickStamps[(hit.count - 1) % clickStamps.length]
            )}
            <small>×{hit.count}</small>
          </span>,
          owner.document.body,
        )}
      {jackpot && <SixSevenBurst jackpot onFinish={() => setJackpot(false)} />}
    </>
  );
}
