import { useEffect, useState } from 'react';
import FloatingButton from './FloatingButton.jsx';
import Timer from './Timer.jsx';
import { getAllScheduledNotifications } from './notifications.js';

export default function Events() {

    const [x , setX] = useState([])
    async function load(){
        setX(await getAllScheduledNotifications())
    }

    useEffect(()=>{
        load()
    },[])
    return (
        <>
        <FloatingButton/>
            <Timer text = {"الحدث القادم بعد"}/>
        </>
    )
}