'use client'; 
import { useState } from "react";
export default function Counter(){
    let [counter, setCounter]= useState(0);
    function onClickHandaler(){
        console.log('Button Clicked');
        setCounter(counter+1);
    }
    return (
        <div>
            <h1>Counter is {counter}</h1>
            <button type="button" onClick={onClickHandaler}>&nbsp;+&nbsp;</button>
        </div>
    )
}
