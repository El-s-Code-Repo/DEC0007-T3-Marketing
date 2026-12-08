
import {Connection} from "./connector.ts"
import {User} from "./user.ts";


await Connection.open();
let temp = await User.create("TestUser","test@example.com",0,"senhaboa123")

console.log(temp)
console.log(await User.get("test@example.com"))
