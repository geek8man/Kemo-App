import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Alert, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const DAYS = ["السبت", "الأحد", "الإثنين", "الثلاثاء", "الإربعاء", "الخميس", "الجمعة"];
const HOURS = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
const MINUTES = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));

export default function LectureEditor({isShowing , setIsShowing , addLecture , setSelectedDay }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    room: '',
    day: 'الأحد',
    time: '00:00'
  });


  function onClose(){
    setIsShowing(false)
}
useEffect(() => {
    if (isShowing) {
        setStep(1);
        setFormData({ name: '', room: '', day: 'الأحد', time: '00:00' });
    }
}, [isShowing]);

const handleNext = () => {
    if (step === 1) {
        if (!formData.name.trim() || !formData.room.trim()) {
            Alert.alert("أدخل البيانات");
            return;
        }
    }
    
    if (step < 3) {
        setStep(step + 1);
    } else {
        setIsShowing(false)
        addLecture({...formData , id: Date.now()})
        setSelectedDay(formData.day)
    }
  };

  const handleBack = () => step > 1 && setStep(step - 1);

  const updateTime = (val, type) => {
    let [h, m] = formData.time.split(':');
    if (type === 'H') h = val;
    else m = val;
    setFormData({ ...formData, time: `${h}:${m}` });
  };

  return (
    <Modal isShowing={isShowing} animationType="slide" transparent={true}>
      <View style={styles.modalOverlay}>
        <View style={styles.container}>
          
          {/* Header & Progress */}
          <View style={styles.header}>
            <View style={styles.progressContainer}>
              {[1, 2, 3].map((i) => (
                <View key={i} style={[styles.dot, step >= i && styles.activeDot]} />
              ))}
            </View>
            <Text style={styles.title}>إضافة محاضرة جديدة</Text>
          </View>

          {/* Content Steps */}
          <View style={styles.content}>
            
            {/* الخطوة 1: المعلومات الأساسية */}
            {step === 1 && (
              <View>
                <Text style={styles.label}>اسم المادة</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="مثال: English" 
                  value={formData.name}
                  onChangeText={(t) => setFormData({...formData, name: t})}
                />
                <Text style={styles.label}>رقم القاعة / المكان</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="مثال: 126 أو Hall A" 
                  value={formData.room}
                  onChangeText={(t) => setFormData({...formData, room: t})}
                />
              </View>
            )}

            {/* الخطوة 2: اختيار اليوم */}
            {step === 2 && (
              <View>
                <Text style={styles.label}>اختر اليوم</Text>
                <View style={styles.daysGrid}>
                  {DAYS.map((d) => (
                    <TouchableOpacity 
                      key={d} 
                      style={[styles.dayButton, formData.day === d && styles.activeDay]}
                      onPress={() => setFormData({...formData, day: d})}
                    >
                      <Text style={[styles.dayText, formData.day === d && styles.activeDayText]}>{d}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* الخطوة 3: اختيار الوقت (نظام 24 ساعة) */}
            {step === 3 && (
              <View style={{ alignItems: 'center' , cursor:"pointer" , userSelect:"none"}}>
                
                {/* التنبيه التحذيري (Tip) */}
                <View style={styles.warningTip}>
                  <Ionicons name="alert-circle" size={20} color="#856404" />
                  <Text style={styles.warningText}>
                    يرجى استخدام نظام الـ 24 ساعة (مثلاً: 14:00 بدلاً من 02:00 مساءً)
                  </Text>
                </View>

                <Text style={styles.label}>توقيت المحاضرة</Text>
                
                <View style={styles.pickerContainer}>
                  {/* عمود الساعات */}
                  <View style={styles.scrollWrapper}>
                    <ScrollView 
                      showsVerticalScrollIndicator={false}
                      snapToInterval={45}
                      decelerationRate="fast"
                      onMomentumScrollEnd={(e) => {
                        const index = Math.round(e.nativeEvent.contentOffset.y / 45);
                        updateTime(HOURS[index], 'H');
                      }}
                    >
                      <View style={{ height: 50 }} /> 
                      {HOURS.map(h => <Text key={h} style={styles.scrollItem}>{h}</Text>)}
                      <View style={{ height: 50 }} />
                    </ScrollView>
                  </View>

                  <Text style={styles.separator}>:</Text>

                  {/* عمود الدقائق */}
                  <View style={styles.scrollWrapper}>
                    <ScrollView 
                      showsVerticalScrollIndicator={false}
                      snapToInterval={45}
                      decelerationRate="fast"
                      onMomentumScrollEnd={(e) => {
                        const index = Math.round(e.nativeEvent.contentOffset.y / 45);
                        updateTime(MINUTES[index], 'M');
                      }}
                    >
                      <View style={{ height: 50 }} />
                      {MINUTES.map(m => <Text key={m} style={styles.scrollItem}>{m}</Text>)}
                      <View style={{ height: 50 }} />
                    </ScrollView>
                  </View>
                </View>
                
                <View style={styles.timeResult}>
                  <Text style={styles.timeResultText}>{formData.time}</Text>
                </View>
              </View>
            )}
          </View>

          {/* Footer Buttons */}
          <View style={styles.footer}>
            <TouchableOpacity onPress={onClose} style={styles.cancelBtn}>
              <Text style={{ color: '#999', fontSize: 16 }}>إلغاء</Text>
            </TouchableOpacity>
            
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {step > 1 && (
                <TouchableOpacity onPress={handleBack} style={styles.backBtn}>
                   <Ionicons name="chevron-forward" size={24} color="#000" />
                </TouchableOpacity>
              )}
              <TouchableOpacity onPress={handleNext} style={styles.nextBtn}>
                <Text style={styles.nextBtnText}>{step === 3 ? "حفظ البيانات" : "التالي"}</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  container: { backgroundColor: '#FFF', borderTopLeftRadius: 35, borderTopRightRadius: 35, padding: 25, minHeight: 520 },
  header: { alignItems: 'center', marginBottom: 25 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#000', marginTop: 15 },
  progressContainer: { flexDirection: 'row', gap: 8 },
  dot: { width: 35, height: 5, backgroundColor: '#F0F0F0', borderRadius: 10 },
  activeDot: { backgroundColor: '#000' },
  content: { flex: 1 },
  label: { fontSize: 16, marginBottom: 12, textAlign: 'right', color: '#555', fontWeight: 'bold' },
  input: { backgroundColor: '#F8F8F8', padding: 18, borderRadius: 15, marginBottom: 20, textAlign: 'right', fontSize: 16, borderWidth: 1, borderColor: '#EEE' },
  daysGrid: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  dayButton: { paddingVertical: 12, paddingHorizontal: 18, borderRadius: 25, borderWidth: 1, borderColor: '#EEE', backgroundColor: '#FFF' },
  activeDay: { backgroundColor: '#000', borderColor: '#000' },
  dayText: { color: '#000', fontWeight: '600' },
  activeDayText: { color: '#FFF' },
  
  // Warning Tip Styles
  warningTip: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: '#FFF3CD',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFEEBA',
    marginBottom: 20,
    width: '100%',
  },
  warningText: {
    color: '#856404',
    fontSize: 13,
    fontWeight: '600',
    marginRight: 8,
    textAlign: 'right',
    flex: 1,
  },

  // Picker Styles
  pickerContainer: { flexDirection: 'row', alignItems: 'center', height: 150, backgroundColor: '#F9F9F9', borderRadius: 25, paddingHorizontal: 30, borderWidth: 1, borderColor: '#F0F0F0' },
  scrollWrapper: { height: 140, width: 60 },
  scrollItem: { height: 45, fontSize: 30, fontWeight: 'bold', textAlign: 'center', lineHeight: 45, color: '#DDD' },
  separator: { fontSize: 30, fontWeight: 'bold', marginHorizontal: 15, color: '#000' },
  timeResult: { marginTop: 20, paddingVertical: 8, paddingHorizontal: 25, backgroundColor: '#000', borderRadius: 12 },
  timeResultText: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  
  // Footer
  footer: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', marginTop: 30 },
  nextBtn: { backgroundColor: '#000', paddingHorizontal: 35, paddingVertical: 15, borderRadius: 18, elevation: 3 },
  nextBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  backBtn: { padding: 10, marginLeft: 10 },
  cancelBtn: { padding: 10 }
});