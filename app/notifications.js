import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import ForegroundService from 'react-native-foreground-service';
// 1. إعداد سلوك الإشعارات (يظهر حتى والتطبيق مفتوح)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// 2. إعداد القناة للأندرويد (ضروري جداً للصوت والظهور)
if (Platform.OS === 'android') {
  Notifications.setNotificationChannelAsync('K4', {
    name: 'المحاضرات',
    importance: Notifications.AndroidImportance.MAX,
    sound: 'mysound',
    vibrationPattern: [0, 250, 250, 250],
    lightColor: '#FF231F7C',
  });
}

// طلب صلاحيات (محسن)
export async function requestPermission() {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  return finalStatus === 'granted';
}

// تحويل اليوم إلى رقم
function getWeekdayNumber(day) {
  const map = {
    "الأحد": 1,
    "الإثنين": 2,
    "الثلاثاء": 3,
    "الأربعاء": 4, // دعم الهمزة
    "الإربعاء": 4,
    "الخميس": 5,
    "الجمعة": 6,
    "السبت": 7,
  };
  return map[day];
}

export async function scheduleLectureNotification(lecture) {
  try {
    let [hour, minute] = lecture.time.split(":").map(Number);
    const weekday = getWeekdayNumber(lecture.day);

    if (!weekday) throw new Error("اليوم المختار غير صحيح");

    let targetMinute = minute - 5;
    let targetHour = hour;
    let targetWeekday = weekday;

    if (targetMinute < 0) {
      targetMinute = 60 + targetMinute; 
      targetHour = targetHour - 1;

      if (targetHour < 0) {
        targetHour = 23;
        targetWeekday = targetWeekday === 1 ? 7 : targetWeekday - 1;
      }
    }
    // ------------------------------------------

    const identifier = await Notifications.scheduleNotificationAsync({
      content: {
        title: "📚 اقترب موعد المحاضرة", // تغيير النص ليكون منطقياً (قبل بـ 5 دقائق)
        body: `محاضرة ${lecture.name} بتبدأ بعد 5 دقائق في قاعة ${lecture.room}`,
        sound: 'mysound',
        android: {
          channelId: 'K4', 
          priority: 'max',
          vibrate: [0, 250, 250, 250]
        },
      },
      trigger: {
        channelId: 'K4', 
        type: 'weekly',
        weekday: targetWeekday,
        hour: targetHour,
        minute: targetMinute,
        repeats: true,
      },
    });

    return identifier; 
  } catch (error) {
    console.error("❌ فشل جدولة المنبه:", error);
  }
}
// جلب كل المنبهات
export async function getAllScheduledNotifications() {
  return await Notifications.getAllScheduledNotificationsAsync();


   
}

// إلغاء منبه محدد (مفيد جداً عند حذف محاضرة واحدة)
export async function cancelNotification(id) {
  if (id) {
    await Notifications.cancelScheduledNotificationAsync(id);
  }
}

// مسح الكل
export async function cancelAllNotifications() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}




export async function updateLectureNotification(oldNotificationId, updatedLecture) {
  try {
    if (oldNotificationId) {
      await Notifications.cancelScheduledNotificationAsync(oldNotificationId);
    }

    const newIdentifier = await scheduleLectureNotification(updatedLecture);
    
    if (newIdentifier) {
      return newIdentifier; 
    }
    
    return null;
  } catch (error) {
    console.error("❌ :", error);
    return null;
  }
}



export async function startService   ()  {
  await ForegroundService.start({
    id: 144,
    title: "المؤقت شغال ⏱️",
    message: "التطبيق يعمل في الخلفية",
    icon: "ic_launcher",
  });
};


export default function noWarn(){}