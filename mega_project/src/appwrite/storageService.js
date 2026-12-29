import { ID, Storage } from "appwrite";
import { client } from "./db";
import conf from "../conf/conf";

if (!conf.appwriteBucketID) {
  throw new Error("Missing Appwrite configuration: VITE_BUCKET_ID");
}

const storage = new Storage(client);
const bucketId = conf.appwriteBucketID;

export const uploadImage = (file, permissions) =>
  storage.createFile({
    bucketId,
    fileId: ID.unique(),
    file,
    permissions,
  });

export const updateImage = (fileId, name, permissions) =>
  storage.updateFile({
    bucketId,
    fileId,
    name,
    permissions,
  });

export const deleteImage = (fileId) =>
  storage.deleteFile({
    bucketId,
    fileId,
  });

export const getImageViewUrl = (fileId) =>
  storage.getFileView({
    bucketId,
    fileId,
  });
