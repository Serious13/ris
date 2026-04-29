import express, {Request, Response, NextFunction} from 'express'
import { createWorker, Worker } from 'tesseract.js';
import fs from "fs"

let worker : Worker

const config = {
  lang: "deu", // default
  oem: 1,       // OCR Engine mode
  psm: 3  
}


async function convertToText() : Promise<string> {    
  try {
    worker = await createWorker('deu'); // kaufland.png //Aral_1.png
    const { data: { text } } = await worker.recognize("../bills/Aral_1.png"); //Netto_2.jpg //Netto_1.jpg //Aral_1.png //Kaufland_1.jpg //DM_1.jpg
    console.log(text);
    saveToFile(text)
    return text;
  }
  catch (e: any) {
    console.log("File was not created", e)
    return e
  }
  finally {
    await worker.terminate();
  }
}

function saveToFile(text : string) {
    try {
        fs.writeFileSync("../billsConverted/Aral_1.txt", text, "utf8")
    }
    catch (e: any) {
        console.log("File was not created", e)
        return e
    }
}

convertToText()