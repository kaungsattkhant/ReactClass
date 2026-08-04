'use client';
import { Suspense, useState } from 'react';

async function getData(){
    await new Promise(resolve=> {
        setTimeout(resolve,3000);
    });
    console.log('return date from get data');
    return "Hello world from get Data"
}
function ChildOne(){
     let data= getData();
    console.log('return chile one ');
    return (
        <div>
            {data}
        </div>
    )
}
function ChildTwo(){
    console.log('return child two');
    return (
        <div>
            Child Two
        </div>
    )
}
export default function WaitPromise(){
    return (
        <div>
            Parent 
                <Suspense fallback={<h2>Loading...</h2>}>
            <ChildOne /> 
            </Suspense>
            <ChildTwo />
        </div>
    )
}