import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('lectures.db');
db.execSync('PRAGMA journal_mode = WAL');
export const initDB = () => {
    db.execSync(`
        CREATE TABLE IF NOT EXISTS lectures (
            id INTEGER PRIMARY KEY ,
            name TEXT NOT NULL,
            room TEXT NOT NULL,
            day TEXT NOT NULL,
            time TEXT NOT NULL,
            notificationID TEXT NOT NULL
        );
    `);
    // try {
    //     db.execSync(`ALTER TABLE lectures ADD COLUMN notificationID TEXT;`);
    //     console.log("Column notificationID added successfully!");
    // } catch (error) {
    //     console.log("Column already exists or error occurred: ", error.message);
    // }
};


export async function saveLecture(data) {
    try {
        await db.runAsync(
            'INSERT INTO lectures (id ,name, room, day, time , notificationID) VALUES (?, ?, ?, ?, ? , ?)',
            [data.id ,data.name, data.room, data.day, data.time ,data.notificationID]
        );
        return true;
    } catch (err) {
        console.error("SQL Error:", err.message);
        return false;
    }
}

export const getAllLectures = async () => {
    return await db.getAllAsync('SELECT * FROM lectures');
};
export const getTimes = async () => {
    return await db.getAllAsync('SELECT time FROM lectures');
};




export async function deleteLectureDB(id) {
    try {
        await db.runAsync("DELETE FROM lectures WHERE id = ?", [id]);
        
        return true;
    } catch (err) {
        return false;
    }
}

export async function readLecture(id) {
    try {
        
      return  await db.getFirstAsync("select name , room , day , time FROM lectures WHERE id = ?", [id]);

    } 
    catch (err) {

        console.log("I am an Error\n");
        console.log(err);
                
        return false;
    }

}

export async function updateLectureDB(data, id) {
    try {
        await db.runAsync(
            `UPDATE lectures 
             SET name = ?, room = ?, day = ?, time = ?  , notificationID = ?
             WHERE id = ?`,
            [data.name, data.room, data.day, data.time, data.notificationID, id]
        );
        return true;
    } catch (err) {
        console.error("SQL Error:", err);
        return false;
    }
}


export default function noWarn(){

}