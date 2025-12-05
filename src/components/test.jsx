import React from "react";
import { useAtom } from "jotai";
import  {A} from '../atomsss';

export default function Counter(){
    const [count, setCount] = useAtom(A);

    return (
      <div className="counter">
        <p>{count}</p>
      </div>
    );
}

