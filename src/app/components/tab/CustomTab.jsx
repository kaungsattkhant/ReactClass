'use client';
import './tab.css'; 
import {useState} from "react";
function TabHeader ({onClick,header}){
  return (
    <div className="tab-header"
            onClick={onClick}
            >
                {header}
                </div>
  )
}
export default function CustomTab({headers,children}){ 
    let [activeTab,setActiveTab]=useState(0);
    return (
        <div>
            <div>
 {
 headers.map((header,i)=>
          
            <TabHeader key={i} className="tab-header"
            onClick={()=>setActiveTab(i)}
            header={header}
            />)
 }
 </div>
           
            <div className="tab-body">
                {children[activeTab]}
            </div>
        </div>
    );
}