import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import Code from './components/Code';

export default function App() {
  return (
    <View style={styles.container}>
      <Code />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
});
