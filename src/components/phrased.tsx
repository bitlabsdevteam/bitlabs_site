import { Fragment } from "react";
import { phrases } from "@/lib/phrases";

/** Heading text that wraps between Japanese phrases, never inside a word. */
export function Phrased({ children }: { children: string }) {
  return phrases(children).map((phrase, i) => (
    <Fragment key={i}>
      {i > 0 ? <wbr /> : null}
      {phrase}
    </Fragment>
  ));
}
