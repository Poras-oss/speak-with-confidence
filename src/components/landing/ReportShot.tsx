// A product shot of the interview report, built with the stageshow kit
// (src/stageshow/kit). It is an illustration, not a screenshot: real words only
// on the answer the story is about, quiet bars everywhere else, and the window
// cropped by the frame rather than shrunk into it.
import { Badge, Bar, Row, Stage, Text, Window } from "@/stageshow/kit";
import "./report-shot.css";

// The site's look, mapped onto the kit's tokens.
const LOOK = {
  "--ss-accent": "var(--primary)",
  "--ss-accent-soft": "color-mix(in oklab, var(--primary) 12%, white)",
  "--ss-canvas": "#f7f4ee",
  "--ss-well": "#ece7dc",
  "--ss-surface": "#fdfcf9",
  "--ss-text-strong": "#131b2e",
  "--ss-text": "#55607a",
  "--ss-font": '"Inter", system-ui, sans-serif',
} as const;

const ANSWERS: { title?: string; score?: string; selected?: boolean; bar?: number }[] = [
  { title: "Why this role", score: "7" },
  { title: "Checkout failures", score: "4", selected: true },
  { title: "A disagreement", score: "6" },
  { bar: 96 },
  { bar: 72 },
  { bar: 110 },
];

export function ReportShot() {
  return (
    <figure className="rs-shot">
      <Stage
        width={920}
        height={440}
        compact={{ below: 640, width: 358, height: 400 }}
        tokens={LOOK}
      >
        {(_state, _rect, layout) => (
          <>
            <Window title="Interview report" className="rs-window">
              <aside className="rs-list">
                <Text className="rs-list__label">Answers</Text>
                {ANSWERS.map((a, i) =>
                  a.title ? (
                    <Row
                      key={i}
                      pad={8}
                      selected={a.selected}
                      className="rs-row"
                      title={
                        <Text className={a.selected ? "rs-row__on" : "rs-row__name"}>
                          {a.title}
                        </Text>
                      }
                      meta={<Text className="rs-row__score">{`${a.score}/10`}</Text>}
                    />
                  ) : (
                    <Row key={i} pad={8} className="rs-row" title={<Bar w={a.bar!} tone={2} />} />
                  ),
                )}
              </aside>

              <div className="rs-main">
                <div className="rs-head">
                  <Text className="rs-title">Checkout failures</Text>
                  <Badge tone="accent">Ownership</Badge>
                </div>

                <div className="rs-block">
                  <Text className="rs-label">You said</Text>
                  <Text className="rs-quote">"We kind of fixed it before the release."</Text>
                </div>

                <div className="rs-block">
                  <Text className="rs-label rs-label--missing">Missing</Text>
                  <Text className="rs-body">Your own action, and proof that it worked.</Text>
                </div>

                <div className="rs-block rs-block--stronger">
                  <Text className="rs-label rs-label--stronger">Stronger</Text>
                  <Text className="rs-body">
                    "I reproduced the double charge with a timeout test, then added an idempotency
                    key to the charge call."
                  </Text>
                </div>

                <div className="rs-filler">
                  <Bar w={layout === "compact" ? 180 : 320} tone={2} />
                  <Bar w={layout === "compact" ? 120 : 240} tone={2} />
                </div>
              </div>
            </Window>

            {/* Satellite: the one big number, straddling the window's lower-left edge. */}
            <div className="rs-pace">
              <Text className="rs-pace__label">Pace</Text>
              <div className="rs-pace__value">
                <Text className="rs-pace__number">152</Text>
                <Text className="rs-pace__unit">words / min</Text>
              </div>
              <div className="rs-pace__track">
                <span className="rs-pace__zone" />
                <span className="rs-pace__pointer" />
              </div>
            </div>
          </>
        )}
      </Stage>
      <figcaption className="rs-caption">Example report. Yours quotes your own answers.</figcaption>
    </figure>
  );
}
