import { useAtomValue, useSetAtom } from "jotai";
import { A, Money } from "../atomsss";

function AnotherCounter() {
    const count = useAtomValue(Money);
    const setCount = useSetAtom(A)
    const increment = () => setCount(c=> c+1)
    const decrement = () => setCount(c=> c-1)

    return ( 
        <div className="Money">
            <p>{count}</p>
        </div>
     );
}

export default AnotherCounter;