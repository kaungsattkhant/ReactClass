export default function ItemList({ items }) {
    return (
        <div> 
            <h1>Item List </h1> 
            <ol>
                {items.map((item,index)=>{
                    return <li key={index}>{item}</li>
                })}
            </ol>
        </div>
    )
}
