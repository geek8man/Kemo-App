import { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function Timer({ text, lectures, setCloserLecture }) {
    const [time, setTime] = useState("00:00:00");
    const daysArr = ["الأحد", "الإثنين", "الثلاثاء", "الإربعاء", "الخميس", "الجمعة", "السبت"];

    useEffect(() => {
        if (!lectures || lectures.length === 0) {
            setTime("00:00:00");
            return;
        }

        const updateTimer = () => {
            const now = new Date();
            const currentDayIndex = now.getDay(); // 0 (الأحد) إلى 6 (السبت)
            
            let targetLecture = null;
            let minDiffMs = Infinity;

            // البحث في المحاضرات
            lectures.forEach(lecture => {
                let lectureDayIndex = daysArr.indexOf(lecture.day);
                if (lectureDayIndex === -1) return;

                // إنشاء تاريخ للمحاضرة في أسبوعنا الحالي
                let [h, m] = lecture.time.split(":").map(Number);
                let lectureDate = new Date(now);
                
                // تعديل اليوم: (يوم المحاضرة - اليوم الحالي)
                let dayDiff = lectureDayIndex - currentDayIndex;
                
                // إذا كان اليوم قد مضى أو هو اليوم لكن الوقت مضى، نضيف 7 أيام (الأسبوع القادم)
                if (dayDiff < 0 || (dayDiff === 0 && (h < now.getHours() || (h === now.getHours() && m <= now.getMinutes())))) {
                    dayDiff += 7;
                }

                lectureDate.setDate(now.getDate() + dayDiff);
                lectureDate.setHours(h, m, 0, 0);

                let diff = lectureDate - now;
                if (diff < minDiffMs) {
                    minDiffMs = diff;
                    targetLecture = lecture;
                }
            });

            if (targetLecture) {
                setCloserLecture(targetLecture.id);
                
                // تحويل فرق التوقيت إلى صيغة HH:MM:SS
                const totalSeconds = Math.floor(minDiffMs / 1000);
                const hours = Math.floor(totalSeconds / 3600);
                const minutes = Math.floor((totalSeconds % 3600) / 60);
                const seconds = totalSeconds % 60;

                const displayTime = 
                    `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
                
                setTime(displayTime);
            }
        };

        // تشغيل التحديث فوراً ثم كل ثانية
        updateTimer();
        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);
    }, [lectures]);

    return (
        <View style={{ marginTop: 50, marginBottom: 40, alignItems: "center" }}>
            
            <Text style={{ fontFamily: "sans-serif" }}>{lectures.length > 0 ? text : ""}</Text>
            <View style={{ borderRadius: 10, width: 235, alignItems: "center" }}>
                <Text style={{ fontFamily: "sans-serif", fontSize: 30 }}>{time}</Text>
            </View>
        </View>
    );
}