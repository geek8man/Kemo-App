import { useEffect, useState } from "react";
// import Data from './Data.json'
import { ScrollView, Text } from 'react-native';
import ConfirmModel from './ConfirmModal.jsx';
import { deleteLectureDB, getAllLectures, initDB, saveLecture, updateLectureDB } from './DB.js';
import FloatingButton from './FloatingButton.jsx';
import Header from './Header.jsx';
import Lecture from './Lecture.jsx';
import LectureEditor from './LectureEditor.jsx';
import { cancelNotification, requestPermission, scheduleLectureNotification, updateLectureNotification } from './notifications.js';
import Tabs from './Taps.jsx';
import Timer from './Timer.jsx';
import UpdateLecture from './UpdateLecture.jsx';
export default function Lectures() {

  const days = ["الأحد", "الإثنين", "الثلاثاء", "الإربعاء", "الخميس", "الجمعة", "السبت"];
  function getDay() {
    return days[new Date().getDay()];
  };
  // This state is sent to Tabs componet 
  // My reason i want to know the day is selected to shows its days
  const [selectedDay, setSelectedDay] = useState(getDay());
  const [lectures, setLectures] = useState([])
  const [isEditorShowing, setIsEditorShowing] = useState(false)
  const [prevInfo, setPrevInfo] = useState({});
  const [isUpdating, setIsUpdating] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteMe, setDeleteMe] = useState(-1);
  const [closerLecture , setCloserLecture] = useState(-1);
  // const todayLectures = lectures.filter(item => item.day === getDay() );
  // const tomorrowLectures = lectures.filter(item => item.day === getDay()+1 );

  async function load() {
    let data = await getAllLectures();
    setLectures(data);
    // await cancelAllNotifications()
    
  }
 
  useEffect(() => {
    initDB()
    requestPermission();
    load()
  }, [])
  
  let current = lectures.filter((item) => {
    return item.day == selectedDay;
  })
  
  async function addLecture(data) {
    const newLecture = {
      id: Date.now(),
      ...data
    }
    setLectures(prev => [...prev, newLecture])
    let notificationID = await scheduleLectureNotification(newLecture);
    let newData = {...data , notificationID};
    
    saveLecture(newData)
    // console.log(await getAllScheduledNotifications())
    
  }
async function updateLecture(newData, id) {
  const currentLecture = lectures.find(item => item.id === id);

  if (currentLecture) {
    try {
      const newNotifID = await updateLectureNotification(currentLecture.notificationID, newData );

      const finalData = { ...newData, notificationID: newNotifID };

      await updateLectureDB(finalData, id);

      setLectures(prev =>
        prev.map(item => (item.id === id ? { ...item, ...finalData } : item))
      );

      console.log("✅");
    } catch (error) {
      console.error("❌:", error);
    }
  }
}
  async function deleteLecture(id) {

    let lecture = lectures.find(item => item.id === id);

    await cancelNotification(lecture.notificationID)
    await deleteLectureDB(id)
    
    setLectures(prev => prev.filter(item => item.id !== id))


  }
  return (
    < >


      <Text style={{ top: 10, left: 10 }}>{getDay()}</Text>
      <FloatingButton setIsEditorShowing={setIsEditorShowing} />
      <Timer text={"المحاضرة القادمة بعد"} lectures = {lectures} setCloserLecture = {setCloserLecture} />
      <ScrollView style={{ marginHorizontal: 10 }}>
        {

          current.length > 0 ? <Header /> : <Text style={{ alignSelf: 'center' }}>لا توجد محاضرات</Text>

        }
        {
          current.map((item, index) => {

            return (
              <Lecture
                key={index}
                id={item.id}
                name={item.name}
                room={item.room}
                time={item.time}
                day={item.day}
                setPrevInfo={setPrevInfo}
                setIsUpdating={setIsUpdating} // when i press on a lecture i need to show the editor
                setIsDeleting={setIsDeleting}
                setDeleteMe={setDeleteMe} 
                closerLecture = {closerLecture}/>
            )

          }
          )
        }

      </ScrollView>
      <Tabs selectedDay={selectedDay} setSelectedDay={setSelectedDay} />
      {isEditorShowing && <LectureEditor isShowing={isEditorShowing} setIsShowing={setIsEditorShowing} addLecture={addLecture} setSelectedDay={setSelectedDay} />}
      {isUpdating && <UpdateLecture isUpdating={isUpdating} setIsUpdating={setIsUpdating} prevInfo={prevInfo} updateLecture={updateLecture} setSelectedDay={setSelectedDay} />}
      {isDeleting && <ConfirmModel setIsDeleting={setIsDeleting} deleteMe={deleteMe} deleteLecture={deleteLecture} />}
    </>

  )
}