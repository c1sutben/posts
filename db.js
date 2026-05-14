import Database from "better-sqlite3";

const db = new Database("database.sqlite")

db.prepare(`CREATE TABLE IF NOT EXISTS posts(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title STRING,
    content STRING,
    )`).run();

export const getAllPosts = () => db.prepare(`SELECT * FROM posts`).all()
export const getPostsById = () => db.prepare(`SELECT * FROM posts WHERE id = ?`).get(id)
export const newPost = (title, content) => db.prepare(`INSERT INTO POSTS () VALUES(?,?)`).run(title, content)
export const deletePost = () => db.prepare(`INSERT INTO POSTS () VALUES(?,?)`).get(id)

