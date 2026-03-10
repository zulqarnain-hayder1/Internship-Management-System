import {MongoClient} from 'mongodb';
const DB_Name = 'LMS'
const URL  = 'mongodb+srv://LMS_User:uXodh9E9cI4jMdUz@cluster12.twewwgl.mongodb.net/?appName=Cluster12'
export const Collection = 'LMS_User'
const client = new MongoClient(URL)

export const connection = async()=>{
    const connect = await client.connect()
    return await connect.db(DB_Name)
}


