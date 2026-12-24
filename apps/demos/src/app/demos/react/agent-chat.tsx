import { useEffect, useRef, useState } from "react";
import {
  SoneButton,
  SoneAgentChat,
  SoneAgentChatDivider,
  SoneAgentChatMessage,
  SoneAgentChatLog,
  SoneAgentChatQuestion,
  SoneAgentChatThought,
  SoneAgentChatComposer,
  SoneAgentChatComposerInput,
  SoneAgentChatStatus,
  type AgentState,
} from "@surface-one/react";

interface Sent {
  id: number;
  from: "user" | "agent";
  kind: "message" | "activity";
  text: string;
  glyph?: string;
  meta?: string;
}

const started = Date.UTC(2026, 9, 17, 12, 47, 0);
const at = (step: number) => started + step * 9000;
const options = [
  { label: "Ship the fix now", hint: "I note the old orders as a follow-up task" },
  { label: "Fix the old orders too", hint: "A migration recomputes their totals" },
];

export default function AgentChatDemo() {
  const [open, setOpen] = useState(true);
  const [asking, setAsking] = useState(true);
  const [sent, setSent] = useState<Sent[]>([]);
  const [draft, setDraft] = useState("");
  const [state, setState] = useState<AgentState>("waiting");
  const [since, setSince] = useState<number | null>(null);
  const [doing, setDoing] = useState("");
  const nextId = useRef(1);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const add = (entry: Omit<Sent, "id">) => {
    const id = nextId.current++;
    setSent((all) => [...all, { ...entry, id }]);
  };

  const finish = (next: AgentState) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setState(next);
    setSince(null);
    setDoing("");
  };

  const run = (text: string) => {
    setAsking(false);
    add({ from: "user", kind: "message", text });
    setState("working");
    setSince(Date.now());
    setDoing("Reading the cart tests");
    // A canned run stands in for the agent; it only ever starts after a user action.
    timers.current.push(
      setTimeout(() => {
        add({ from: "agent", kind: "activity", glyph: "$", text: "Ran npm test -- cart", meta: "ok · 2s" });
        setDoing("Writing the answer");
      }, 1600),
      setTimeout(() => {
        add({
          from: "agent",
          kind: "message",
          text: "This is a demo, so here is a canned answer: the cart suite is green.",
        });
        finish("done");
      }, 3400),
    );
  };


  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    run(text);
  };
  return (
    <SoneAgentChat style={{ height: "560px", width: "100%" }}>
      <SoneAgentChatLog>
        <SoneAgentChatDivider time={at(0)}>Run started · fix-flaky-tests</SoneAgentChatDivider>
        <SoneAgentChatMessage from="user" to="Lead" time={at(1)}>
          The checkout tests fail about once in ten runs. Find out why and fix it.
        </SoneAgentChatMessage>
        <SoneAgentChatMessage speaker="Lead" hue={3} time={at(2)}>
          On it. I'll rerun the suite to catch the failure first.
        </SoneAgentChatMessage>
        <SoneAgentChatMessage
          kind="activity"
          speaker="Lead"
          hue={3}
          glyph="$"
          tone="danger"
          time={at(3)}
          meta={
            <SoneButton
              type="button"
              variant="outline"
              size="icon-xs"
              aria-expanded={open}
              aria-label={open ? "Hide output" : "Show output"}
              onClick={() => setOpen(!open)}
            >
              {open ? "−" : "+"}
            </SoneButton>
          }
          detail={
            open ? (
              <pre tabIndex={0}>
                {"Exit code 1\n✕ checkout › applies the discount once (2 of 20 runs)\n    expected 90, received 81\n    at discount.spec.ts:42:18"}
              </pre>
            ) : undefined
          }
        >
          Ran npm test -- checkout --repeat 20 --reporter=verbose --coverage=false --bail=false
        </SoneAgentChatMessage>
        <SoneAgentChatMessage kind="activity" speaker="Explore" hue={5} time={at(4)}>
          Read 2 files
        </SoneAgentChatMessage>
        <SoneAgentChatMessage
          kind="activity"
          speaker="Lead"
          hue={3}
          time={at(5)}
          meta={
            <span>
              <ins>+3</ins> <del>−1</del>
            </span>
          }
        >
          Edited src/checkout/discount.ts
        </SoneAgentChatMessage>
        <SoneAgentChatMessage kind="activity" speaker="Lead" hue={3} glyph="$" time={at(6)} meta={<span>ok · 41s</span>}>
          Ran npm test -- checkout --repeat 20
        </SoneAgentChatMessage>
        <SoneAgentChatMessage speaker="Lead" hue={3} time={at(7)}>
          <SoneAgentChatThought seconds={12}>
            Two of twenty runs failed with 81 instead of 90, so the discount ran twice. Only a slow run does that,
            which points at a promise nobody awaits.
          </SoneAgentChatThought>
          <p>
            <strong>Fixed: the discount was applied twice.</strong>
          </p>
          <ul>
            <li>
              <code>applyDiscount()</code> ran in a promise nobody awaited, so a slow run applied it again.
            </li>
            <li>
              It is awaited now, and <code>discount.spec.ts</code> covers the slow path.
            </li>
          </ul>
          <p>20 of 20 runs pass.</p>
        </SoneAgentChatMessage>
        <SoneAgentChatDivider tone="success" time={at(8)}>
          Done · 6 turns · 1m 12s
        </SoneAgentChatDivider>
        {asking ? (
          <SoneAgentChatQuestion
            who="Lead"
            hue={3}
            time={at(9)}
            question="Fix the orders that already got the double discount, or ship the fix now?"
            reason="The fix is right. Orders placed before today may already hold a second discount."
            options={options}
            onAnswer={run}
          />
        ) : null}
        {sent.map((e) => (
          <SoneAgentChatMessage
            key={e.id}
            from={e.from}
            kind={e.kind}
            glyph={e.glyph ?? null}
            speaker={e.from === "user" ? null : "Lead"}
            to={e.from === "user" ? "Lead" : null}
            hue={3}
            time={at(10 + e.id)}
            meta={e.meta ? <span>{e.meta}</span> : undefined}
          >
            {e.text}
          </SoneAgentChatMessage>
        ))}
      </SoneAgentChatLog>
      <SoneAgentChatStatus
        state={state}
        speaker="Lead"
        hue={3}
        since={since}
        actions={
          state === "working" ? (
            <SoneButton type="button" variant="outline" size="sm" onClick={() => finish("idle")}>
              Interrupt
            </SoneButton>
          ) : undefined
        }
      >
        {doing}
      </SoneAgentChatStatus>
      <SoneAgentChatComposer
        onSubmitted={send}
        actions={
          <SoneButton type="submit" size="sm" disabled={!draft.trim()}>
            Send
          </SoneButton>
        }
      >
        <SoneAgentChatComposerInput
          placeholder="Message the lead…"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
      </SoneAgentChatComposer>
    </SoneAgentChat>
  );
}
