export interface bill {
    shop?: string, //Händlername
    date?: string, //Belegdatum
    totalAmount?: number,//Gesamtbetrag
    currency?: string, //währung
    items?: Array<{name: string, price: number}>, //Einzelpositionen
    category: string
}