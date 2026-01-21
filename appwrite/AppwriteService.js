import { Client, Account, ID, Databases } from "appwrite";

const client = new Client()
  .setProject("68ee71de0020ca5d6a33")
  .setEndpoint("https://nyc.cloud.appwrite.io/v1");

const account = new Account(client);
const databases = new Databases(client);

export { client, account, databases, ID };
