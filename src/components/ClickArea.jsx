import { useAtomValue, useSetAtom } from "jotai";
import React from "react";
import { ClickStrenght, Money } from "../atomsss";

export default function ClickArea() {
  const setMoney = useSetAtom(Money);
  const strenght = useAtomValue(ClickStrenght);
  const hit = () => setMoney((c) => c + strenght);

  return (
    <div className="clickarea">
      {/* <div className="monster"></div> */}
      <div className="island" onClick={hit}></div>
    </div>
  );
}
