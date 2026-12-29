import { ID, Permission, Query, Role } from "appwrite";
import { databaseId, tableId, tablesDB } from "./db";

export const createPost = (post) =>
  tablesDB.createRow({
    databaseId,
    tableId,
    rowId: ID.unique(),
    data: post,
    permissions: [
      Permission.read(Role.users()),
      Permission.update(Role.user(post.userid)),
      Permission.delete(Role.user(post.userid)),
    ],
  });

export const getPost = (postId) =>
  tablesDB.getRow({
    databaseId,
    tableId,
    rowId: postId,
  });

export const updatePost = (postId, updates) =>
  tablesDB.updateRow({
    databaseId,
    tableId,
    rowId: postId,
    data: updates,
  });

export const deletePost = (postId) =>
  tablesDB.deleteRow({
    databaseId,
    tableId,
    rowId: postId,
  });

export const listActivePosts = () =>
  tablesDB.listRows({
    databaseId,
    tableId,
    queries: [Query.equal("status", "active")],
  });
