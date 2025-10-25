import { useState,useEffect } from "react";

export const Clicker =() => {
    const [clic,setClic] = useState(0);
    
    useEffect(()=>{
        document.title=`Hisiste ${clic} Clic`;
    },[clic])

    return (
        <button onClick={()=>setClic(clic+1)}> Contador ({clic})</button>
    )
}