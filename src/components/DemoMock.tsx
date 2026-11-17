import type { CSSProperties } from "react";
import { TINT_VAR, type Feature, type Tint } from "@/data/features";

const tintStyle = (tint: Tint) =>
  ({ "--tint": TINT_VAR[tint] }) as CSSProperties;

export default function DemoMock({ feature }: { feature: Feature }) {
  const { strip, typed, proposal, done } = feature;

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden rounded-2xl border-[3px] border-ink bg-card shadow-hard-8"
    >
      {/* Tab strip */}
      <div className="flex items-end gap-1 overflow-hidden border-b-[3px] border-ink bg-locked px-3 pt-3">
        <div className="mb-2.5 mr-2 flex flex-none gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="size-[11px] rounded-full border-2 border-ink bg-card"
            />
          ))}
        </div>
        {strip.map((item, i) =>
          item.kind === "chip" ? (
            <span key={i} className="mock-chip" style={tintStyle(item.tint)}>
              {item.label}
            </span>
          ) : (
            <span
              key={i}
              className={`mock-tab${item.closes ? " mock-tab--closes" : ""}`}
              style={tintStyle(item.tint)}
            >
              {item.label}
            </span>
          ),
        )}
      </div>

      {/* Body: empty page on the left, TabPeace side panel on the right */}
      <div className="flex min-h-[236px]">
        <div className="flex-1 basis-0" />
        <div className="flex min-w-0 flex-[0_1_270px] flex-col gap-2.5 border-l-[3px] border-ink bg-bg p-3">
          <span className="self-start rounded-[10px] border-2 border-ink bg-orange px-2.5 py-1 text-[13px] font-bold shadow-hard-2">
            37 tabs open
          </span>

          <div className="mock-bubble self-end rounded-[10px_10px_2px_10px] bg-ink px-2.5 py-2 font-mono text-[11px] text-bg">
            <span
              className="mock-typed"
              style={{ "--n": typed.length } as CSSProperties}
            >
              {typed}
            </span>
          </div>

          <div className="grid">
            <div className="mock-proposal col-start-1 row-start-1 flex flex-col gap-2 rounded-xl border-2 border-ink bg-card p-2.5 shadow-hard-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
                Proposal · not applied yet
              </span>
              {proposal.lines.map((line) => (
                <span
                  key={line.label}
                  className="flex items-center gap-2 text-[12px] font-semibold leading-tight"
                >
                  {line.dot && (
                    <span
                      className="size-2.5 flex-none rounded-full border-2 border-ink"
                      style={{ background: TINT_VAR[line.dot] }}
                    />
                  )}
                  {line.label}
                </span>
              ))}
              <span className="flex gap-2">
                {proposal.actions.map((a) => (
                  <span
                    key={a.label}
                    className={`rounded-lg border-2 border-ink px-2.5 py-1 text-[11px] font-bold ${
                      a.primary ? "bg-ink text-bg" : "bg-card"
                    }`}
                  >
                    {a.label}
                  </span>
                ))}
              </span>
            </div>

            <div className="mock-done col-start-1 row-start-1 flex flex-col items-start gap-2 self-start rounded-xl border-2 border-ink bg-card p-2.5 shadow-hard-2">
              <span className="text-[12px] font-bold leading-tight">
                {done}
              </span>
              <span className="rounded-lg border-2 border-ink bg-card px-2.5 py-1 text-[11px] font-bold">
                Undo
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
