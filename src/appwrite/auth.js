import conf from '../conf/conf.js'
import { Client, Account, ID } from "appwrite";

export class AuthService {
    client = new Client();
    account;

    //vendor lockin solution
    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjId);
        this.account=new Account(this.client)
    }
    async createAccount({ email, password, name }) {
    try {
        const userAccount = await this.account.create(ID.unique(), email, password, name);
        if (userAccount) {
            // Wait for login to finish before proceeding
            await this.login({ email, password });
        }
        return userAccount;
    } catch (error) {
        throw error;
    }
}
    async login({email,password}){
        try {
            return await this.account.createEmailPasswordSession(email,password)
        } catch (error) {
            throw error
        }
    }
    async getCurrentUser(){
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite Service :: getCurrentUser :: error",error)
            return null;
        }
        
    }
    async logout(){
        try {
            //will delete the user login from all wherver he logged in using diff browser
            await this.account.deleteSessions();
        } catch (error) {
            console.log("Appwrite Service :: Logout :: error",error)
        }
    }
}

// whenever this service is called , the constructor will be called automatically
const authService = new AuthService();

export default authService