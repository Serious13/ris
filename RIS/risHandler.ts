import express, {Request, Response, NextFunction} from 'express'
import dotenv from 'dotenv'
import { HttpService } from './HttpService'
import { AxiosInstance } from 'axios'
import { mongoInteractor } from "./interactors/mongoInteractor"
import cors from 'cors'

dotenv.config({ path: '../.env' })

const baseUrl : string = String(process.env.BASEURL)
const httpService : HttpService = new HttpService(baseUrl)
const axiosClient : AxiosInstance = httpService.createAxiosInstance()
const interactor : mongoInteractor = new mongoInteractor(axiosClient)

const app = express()

app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())

app.get('/bill', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const bills = await interactor.findBillPositions(req.query?.shop ? String(req.query.shop) :"")
        console.log("bills are", bills)
        res.status(200).send(bills)
    }
    catch(e : any) {
        console.log("error", e, e.response)
        return e
    }  
})

app.get('/bills', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const bills = await interactor.findAllBills()
        console.log("bills are", bills)
        res.status(200).send(bills)
    }
    catch(e : any) {
        console.log("error", e, e.response)
        return e
    }  
})

app.post('/bill', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const bill = await interactor.postBill({"newbill" :"works"})
        res.status(200).send("Succuess")
    }
    catch(e : any) {
        console.log("error", e, e.response)
        return e
    }  
})

app.listen(process.env.port, () => {
    console.log(`Server running on port ${process.env.port}`);
})