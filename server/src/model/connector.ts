// Source - https://stackoverflow.com/a/49400334
// Posted by Matt, modified by community. See post 'Timeline' for change history
// Retrieved 2026-09-23, License - CC BY-SA 4.0
import {MongoClient,UUID} from "mongodb";


export class Connection {

    static user:import("mongodb").Collection<any>;
    static ticket:import("mongodb").Collection<any>;
    static client:MongoClient;
    static db:import("mongodb").Db;
    static url:string;


    static async open() {
        if (this.client) return this.db;
        this.client = await MongoClient.connect(this.url,{
            pkFactory: {
                createPk: () => new UUID().toString()
            }
        });
        this.db = this.client.db("Nexus");
        this.user = this.db.collection('Users');
        this.ticket = this.db.collection('Raffle_tickets');
        return this.db;
    }

}

Connection.url = process.env.DATABASE_URL || 'mongodb://127.0.0.1:27017/';