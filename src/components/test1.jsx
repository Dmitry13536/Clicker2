import { useAtomValue, useSetAtom } from "jotai";
import { A, Money } from "../atomsss";

function AnotherCounter() {
    const count = useAtomValue(Money);
    const setCount = useSetAtom(A)

    return ( 
        <div className="Money">
            <p>{count}</p>
        </div>
     );
}

export default AnotherCounter;