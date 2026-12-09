import {Connection} from "./connector.ts";
import {User} from "./user.ts";


export class Raffle_ticket{
    _id:string
    num:number
    client_id:string
    date_claimed:number

    constructor(num:number,client_id:string="",id:string = "") {
        this._id = id
        this.num = num
        this.client_id = client_id
        this.date_claimed = 0
    }

    async save(){
        try {
            let data = await Connection.ticket.insertOne({
                number:this.num,
                client_id:this.client_id,
                date_claimed:this.date_claimed
                });
            if (data.insertedId != null) {
                this._id = data.insertedId.toString();
            }
        } catch (err) {
            console.log(err);
        }
    }

    static async claim(code:string, email:string){
        let testTicket = await Connection.ticket.findOne({_id:code})
        let datenow = Date.now()
        console.log(datenow)
        if (testTicket?.client_id === ""){
            let updateTicket = await Connection.ticket.findOneAndUpdate(
                {   _id: code},
                { $set: { client_id: email ,date_claimed:datenow} },
            );
            console.log(updateTicket)
        }else{
            return "ticket already claimed"
        }
        return null
    }

    static async create(){
        let tickets = await Connection.ticket.find().toArray()
        let newTicket = new Raffle_ticket(tickets.length+1,"")
        await newTicket.save()
        return newTicket
    }
    static async getUser(number:number){
        let testTicket = await Connection.ticket.findOne({number:number});
        if (testTicket != null) {
            return User.get(testTicket.client_id)
        } else {
            return null;
        }
    }

    static async getTickets(user_email:string){
        let claimedTickets = await Connection.ticket.find({client_id: user_email}).toArray();
        console.log(claimedTickets)
        return claimedTickets
    }
    static async getTicket(num:number){
        let claimedTickets = await Connection.ticket.findOne({number:num});
        console.log(claimedTickets)
        return claimedTickets
    }


}