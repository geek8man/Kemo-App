import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
export default function ConfirmModal({setIsDeleting , deleteMe , deleteLecture}) {


    function onConfirm(){
        setIsDeleting(false)
        deleteLecture(deleteMe);
   }
    
    function onCancel(){
        setIsDeleting(false)
    }

  return (
    <Modal transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.alertBox}>
          <Text style={styles.title}>تأكيد الحذف</Text>
          <Text style={styles.message}>هل تريد حذف  عنصر؟ لا يمكن التراجع عن هذا الإجراء.</Text>
          
          <View style={styles.btnContainer}>
            <TouchableOpacity onPress={onConfirm} style={[styles.btn, styles.deleteBtn]}>
              <Text style={styles.deleteText}>حذف</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={onCancel} style={styles.btn}>
              <Text style={styles.cancelText}>إلغاء</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  alertBox: { width: 300, backgroundColor: 'white', borderRadius: 20, padding: 20, alignItems: 'center' },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  message: { textAlign: 'center', color: '#666', marginBottom: 20 },
  btnContainer: { flexDirection: 'row-reverse', gap: 10 },
  btn: { paddingVertical: 10, paddingHorizontal: 25, borderRadius: 10 },
  deleteBtn: { backgroundColor: '#FF3B30' },
  deleteText: { color: 'white', fontWeight: 'bold' },
  cancelText: { color: '#007AFF' }
});