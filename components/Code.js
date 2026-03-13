
import { CameraView, useCameraPermissions } from "expo-camera";
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

const Code = () => {
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);

    if (!permission) return <View />

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Text>Engedély szükséges a kamera használatahoz</Text>
                <Button title="Engedélyez" onPress={requestPermission} />
            </View>
        );
    }
    const handleBarecodeScanned = ({ type, data }) => {
        setScanned(true);
        alert('QR kód beolvasva: ' + data);
    };
    return (
        <View style={styles.container}>
            <CameraView
                style={StyleSheet.absoluteFill}
                facing="back"
                onBarcodeScanned={scanned ? undefined : handleBarecodeScanned}
                barcodeScannerSettings={{                    
                    barcodeTypes: ["qr"],
                }}
            />
            {scanned && (
                <View style={styles.buttonContainer}>
                    <Button title={"Vissza"} onPress={() => setScanned(false)} />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000",
        justifyContent: "center",
    },
    buttonContainer: {
        position: 'absolute',
        bottom: 50,
        left: 20,
        right: 20,
        backgroundColor: 'rgba(255,255,255,0.7)',
        borderRadius: 10,
    }
});

export default Code
