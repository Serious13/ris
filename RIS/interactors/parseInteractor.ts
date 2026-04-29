import fs from "fs"
import { pickCategory } from "./categoryPicker"
import { bill } from "../styles/interfaces"

function parseFile() : bill {
    try {
        let date : string = ""
        let shop : string = ""
        let currency : string = ""
        let totalAmountEuro : RegExpMatchArray | null = null
        let shoppingItemMatch : RegExpMatchArray | null = null
        let totalAmount : number = 0
        let shoppingIems: Array<{[key: string] : any}> = []
        let name : string = ""
        let price : number = 0
        let category : string = ""

        const file = fs.readFileSync("../billsConverted/Aral_1.txt", { encoding: 'utf8', flag: 'r' })
        const fileStr = file.toString()
        const fileStrSplitted = fileStr.split("\n")
        shop = fileStrSplitted[0]
        category = pickCategory(shop)

        for (const str of fileStrSplitted) {
            if (str.includes("Datum") || str.includes("Datum/Uhrzeit")) {
                console.log("found", str.split(":")[1].split(" ")[0])
                date = str.split(":")[1].split(" ")[0]
            }
            if (str.includes("Euro") || str.includes("EUR")) {
               currency = "EURO"
               totalAmountEuro = str.match(/\d+[.,]\d{1,2}/g)
               totalAmountEuro ? totalAmount = parseFloat(totalAmountEuro[totalAmountEuro.length - 1].replace(",", ".")) : 0.0
            }
            shoppingItemMatch = str.trim().match(/^(.+?)\s+(\d+[.,]\d{1,2})\s*([A8]?)$/)
            if (shoppingItemMatch && !str.includes("Euro") && !str.includes("Datum") && str !== shop) {
                name = shoppingItemMatch[1].trim()
                price = parseFloat(shoppingItemMatch[2].replace(",", "."))
                shoppingIems.push({ name, price })
            }
        }                
        console.log("Items:", shop, category, date, currency, totalAmount, shoppingIems )
        return { shop, category, date, currency, totalAmount, shoppingIems } as bill
    }
    catch(e : any) {
        console.log("Error occured while reading file", e)
        return e
    }
   
}

parseFile()