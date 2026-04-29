import axios from "axios"
import { useState } from "react"
export function Bill() {
    const [positions, setPositions] = useState<any>([])
    async function showPositions() {
        try{
            console.log("String(process.env.BASIC_URL", process.env.BASIC_URL1)
            const positionsOpened = await axios.get(String(process.env.BASIC_URL1) + "bill/shop=1")
            setPositions([...positions, positionsOpened])
            return positions
        }
        catch(e: any) {
            console.log("e", e)
        } 
    }
    return(
        <div>
            <button onClick={showPositions}>Show positions of one bill by Shop</button>
        </div>
    )

}