import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

export default function FloatingButton({setIsEditorShowing}) {
    function handelPress(){
        setIsEditorShowing(true)
    }
    return (
        <View style={styles.container}>
            
            <TouchableOpacity 
            onPress={handelPress}
                style={styles.fab} 
                activeOpacity={0.8}
            >
                <Svg width={30} height={30} viewBox="0 0 24 24" fill="none">
                    <Path 
                        d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" 
                        fill="white" 
                    />
                </Svg>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        right: 0,
        width: 100, 
        height: 150,
        pointerEvents: 'box-none', 
    },
    fab: {
        position: 'absolute',
        width: 60,
        height: 60,
        alignItems: 'center',
        justifyContent: 'center',
        right: 20,
        bottom: 80,
        backgroundColor: '#000000',
        borderRadius: 30,
        elevation: 8,
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 2 },
        zIndex: 1000,
    }
});