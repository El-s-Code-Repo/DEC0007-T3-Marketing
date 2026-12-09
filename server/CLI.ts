import * as webpush from "web-push"
import {User} from "./src/model/user.ts";
import {Connection} from "./src/model/connector.ts";
import {Raffle_ticket} from "./src/model/raffle_ticket.ts";

let PUBLIC_KEY = "BCXiM9SgajQPXMZIqPe6LOonyLPSzi_22ko2eVvHokbztKemNb213Zq6WLMjUMeLiISQAOKuawHwJxcu2mkHAF4"

let PRIVATE_KEY = "GOVV2hSLu6izRUkj5QI3tjEjrtUbA0wU0krEVr7mFwY"

webpush.setVapidDetails(
    'mailto:seuemail@example.com',
    PUBLIC_KEY,
    PRIVATE_KEY
);
const args = process.argv.slice(2)

console.log(args)

await Connection.open();
console.log(args[0])
let ticket = await Raffle_ticket.getTicket(parseInt(args[0]))
let usr = await User.get(ticket.client_id)
if(usr == null) throw Error("fuck")


await webpush.sendNotification(
    //@ts-ignore
    usr.notification_link,
    JSON.stringify({
        title: 'Promoção Nexus',
        body: args[1]
    })
);

await Connection.client.close()

