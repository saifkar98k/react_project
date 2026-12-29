import conf from "../conf/conf";
import { Client, TablesDB } from "appwrite";

const requiredConfig = {
  VITE_APPWRITE_URL: conf.appwriteUrl,
  VITE_PROJECT_ID: conf.appwriteProjectID,
  VITE_DATABASE_ID: conf.appwriteDatabaseID,
  VITE_TABLE_ID: conf.appwriteTableID,
};
const missingConfig = Object.entries(requiredConfig)
  .filter(([, value]) => !value)
  .map(([key]) => key);

if (missingConfig.length > 0) {
  throw new Error(`Missing Appwrite configuration: ${missingConfig.join(", ")}`);
}

export const client = new Client()
  .setEndpoint(conf.appwriteUrl)
  .setProject(conf.appwriteProjectID);

export const tablesDB = new TablesDB(client);
export const databaseId = conf.appwriteDatabaseID;
export const tableId = conf.appwriteTableID;