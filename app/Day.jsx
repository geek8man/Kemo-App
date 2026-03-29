import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Day({ name, active, onSelect }) {
  return (
    <TouchableOpacity
      onPress={onSelect} // نفذ الوظيفة القادمة من الأب
      activeOpacity={0.7}
      style={{ 
        flexDirection: 'column', 
        alignItems: 'center', 
        marginHorizontal: 10 
      }}
    >
      <View
        style={{
          height: 22,
          width: 22,
          borderRadius: 11,
          borderWidth: 2,
          // اللون يتحدد بناءً على خاصية active
          borderColor: active ? '#000000' : '#BBB', 
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 4,
        }}
      >
        {active && (
          <View style={{
            height: 10,
            width: 10,
            borderRadius: 5,
            backgroundColor: '#000000',
          }} />
        )}
      </View>
      
      <Text style={{ 
        fontSize: 10, 
        color: active ? '#000000' : '#555',
        fontWeight: active ? 'bold' : 'normal',
        fontFamily: 'sans-serif' // الخط اللي طلبته
      }}>
        {name}
      </Text>
    </TouchableOpacity>
  );
}