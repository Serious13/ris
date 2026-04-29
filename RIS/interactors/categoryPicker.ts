export function pickCategory(shop : string) : string {
    let pickedCategory : string = ""
    const categories : object = {
        "foodStore" : ["Rewe"],
        "household" : ["DM"],
        "gastronomy" : [""],
        "health" : ["Apotheke"],
        "electonic" : ["Conrad"],
        "other" : []
    }
    for (let [category, shops] of Object.entries(categories)) {
        if (shops.includes(shop)) {
            pickedCategory = category
        }
    }
    return pickedCategory ? pickedCategory : "other"
}