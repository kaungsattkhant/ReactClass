'use client'
import CustomButton from "./CustomButton"
export default function CustomButtonDemo(){
    const onClickHandler = () => {
        console.log("clicked");
    }
    return (
        <div>
            <CustomButton onClick={onClickHandler} label={"click me"} />
        </div>
    )

}