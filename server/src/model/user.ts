import {Connection} from "./connector.ts";




export class User{
    name:string;
    email:string;
    permission:number;
    notification_link:string
    // passwd_hash
    password:string // TODO:CHANGE THIS TO USE HASHING AND SALTING!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!



    constructor(name:string,email:string,permission=0,pass:string,link:string="") {
        this.name = name
        this.email = email
        this.permission = permission
        this.notification_link = link
        this.password = pass
    }

    async save(){
        let updateTicket = await Connection.user.findOneAndUpdate(
            {   _id: this.email},
            { $set: { name: this.name ,notification_link:this.notification_link} },
        );
    }

    /*
    Used by /api/register for new client sign-ups
    returns a string on error
     */
    static async create(name:string,email:string,permission=0,pass:string,link:string=""):Promise<string|null>{
        try{
            const result = await Connection.user.insertOne({
                name:name,
                _id:email, //to guarantee one per email
                permissions:permission,
                notification_link:link,
                password:pass

            });
        }catch (err){
            // console.log(err)
            return "Email already registered"
        }
        return null
    }
    static async get(email:string):Promise<User|null>{
        let testUser = await Connection.user.findOne({_id:email});
        if (testUser != null) {
            return new User(testUser.name,testUser._id,testUser.permissions,testUser.password,testUser.notification_link)
        } else {
            return null;
        }

    }
    /*
    returns true
     */
    static async login(email:string,password:string):Promise<boolean>{
        let testUser = await Connection.user.findOne({_id:email});
        console.log(testUser?._id+ ":" + email)
        console.log(testUser?.password+ ":" + password)
        return testUser.password === password;
    }




}
