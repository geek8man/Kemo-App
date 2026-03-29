import { ScrollView, StyleSheet, View } from "react-native";
import Day from './Day.jsx';

export default function Taps({selectedDay , setSelectedDay}) {


    const days = ["الأحد", "الإثنين", "الثلاثاء", "الإربعاء", "الخميس", "الجمعة", "السبت" ];


  return (
    <View style={styles.blackBar}>
      <ScrollView 
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          flexDirection: 'row-reverse',
          justifyContent: 'center',
          alignItems: 'center',
          minWidth: '100%'
        }}
      >
        {days.map((day) => (
          <Day 
            key={day}
            name={day} 
            active={selectedDay === day} 
            onSelect={() => setSelectedDay(day)} 
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  blackBar: {
    backgroundColor: "#ffffff",
    width: '100%',
    height: 70, 
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE'
  },
});