import conf from "../conf/conf"
import { Client, Account, ID } from "appwrite";
 export class AuthServices{
    client=new Client();
    account;
    constructor()
    {
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectID)
        this.account=new Account(this.client);


    }
    async createAccount({email,password,name})
    {
        const userAccount = await this.account.create(ID.unique(), email, password, name);
        if (userAccount) {
            return this.login({ email, password });
        }
        return userAccount;
    }
    async login({email,password})
    {
        return this.account.createEmailPasswordSession({ email, password });
    }
    async currentUser()

    {
        try {
            return await this.account.get();
            
        } catch (error) {
            if (error.code === 401) {
                return null;
            }
            
            throw error;
        }

    }
    async logout()  {
        return this.account.deleteSession("current");
    }


 }
 const authServices=new AuthServices();


 export default authServices;