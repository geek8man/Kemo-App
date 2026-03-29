import { Text, View } from "react-native";
export default function Header() {

    return (

        <View style={{   
                flexDirection:"row",     
                justifyContent:'space-between',
                alignItems: "center",
               }}>
            <Text>الساعة</Text>
            <Text>المحاضرة</Text>
            <Text>القاعة</Text>
        </View>
    );
}