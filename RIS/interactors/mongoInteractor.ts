import * as mongoDB from "mongodb";
import * as dotenv from "dotenv";
import * as path from "path";
import { AxiosInstance } from 'axios'
import { bill } from "../styles/interfaces";

dotenv.config({ path: path.resolve(__dirname, '../.env') })

export class mongoInteractor {
    axiosClient : AxiosInstance
    connectionUrl : string = ""
    dbName : string
    dbColl : string

    constructor(axiosClient : AxiosInstance) {
        this.axiosClient = axiosClient
        this.connectionUrl = process.env?.DB_CONN_STRING || ""       
        this.dbName = process.env?.DB_NAME || ""
        this.dbColl = process.env?.DB_COL || ""
    }
   
    client : mongoDB.MongoClient = new mongoDB.MongoClient(process.env?.DB_CONN_STRING || "")

    async postBill(bill : any) : Promise<any> {
        try {
            await this.client.connect();
            const db = this.client.db(this.dbName)
            const coll = db.collection(this.dbColl)
            const data = await coll.insertOne(bill)
            console.log(`connected to database: ${this.dbName} and document was inserted with the _id: ${data.insertedId}`)
            return data.insertedId.toString()
        }
        catch(e) {
            return e
        }
        finally {
            //await client.close()
        }
    }

    async findAllBills() : Promise<any> {
        try {
            await this.client.connect();
            const db = this.client.db(this.dbName);
            const coll = db.collection(this.dbColl);
            const data = await coll.find({}).toArray();
            console.log(`Connected to database: ${this.dbName}, collection: ${this.dbColl}, found ${data.length} bills`);
            return data;
        }
        catch(e) {
            return e;
        }
        finally {
            //await this.client.close();
        }
    }

     async findBillPositions(shop : string) : Promise<any> {
        try {
            await this.client.connect();
            const db = this.client.db(this.dbName)
            const coll = db.collection(this.dbColl)
            const data = await coll.findOne({"shop" : shop})
            console.log(`connected to database: ${this.dbName}} and shop was found`)
            return data
        }
        catch(e) {
            return e
        }
        finally {
            //await client.close()
        }
    }
}
