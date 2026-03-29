import { Text, TouchableOpacity, View } from "react-native";
export default function Lecture({ time = "", name = "", room = "", day = "", id, setPrevInfo, setIsUpdating, setIsDeleting, setDeleteMe, closerLecture }) {

    function handleLongPress() {

        setIsDeleting(true)
        setDeleteMe(id);
    }


    function handlePress() {
        setIsUpdating(true)
        setPrevInfo({
            id: id,
            name: name,
            room: room,
            day: day,
            time: time
        })
    }
    return (

        <TouchableOpacity
            onPress={handlePress}
            onLongPress={handleLongPress}
            style={{
                flexDirection: "row",
                height: 65,
                borderRadius: 10,
                backgroundColor: "#ffffff",
                marginBottom: 10,
                alignItems: "center",
                padding: 5,
                justifyContent: "space-between",
                borderWidth: closerLecture === id ? 2 : 0,
                borderColor: closerLecture === id ? "black" : "transparent",
            }}>

            <View style={{ flex: 1, alignItems: 'center' }}>

                <Text
                    style={{
                        borderRadius: 10,
                        fontSize: 15,
                        textAlign: "center",
                        // color:"white"
                    }}
                >{time}
                </Text>
            </View>

            <View style={{ flex: 2, alignItems: 'center' }}>


                <Text style={{
                    fontSize: 15,
                    // color:"white" 
                }}>{name}
                </Text>
            </View>

            <View style={{ flex: 1, alignItems: 'center' }}>

                <Text
                    style={{
                        borderRadius: 10,
                        fontSize: 15,
                        textAlign: "center",
                        // color:"white"
                    }}
                >{room}
                </Text>
            </View>

        </TouchableOpacity>
    );
}

