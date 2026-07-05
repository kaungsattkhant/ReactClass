'use client'
export default function CustomButton ({onClick,label}){
    return (
        <div>
            <button type={"button"} onClick={onClick} >{label }</button>
        </div>
    )
}