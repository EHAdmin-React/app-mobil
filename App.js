import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, Text, ScrollView} from 'react-native';
import PantallaProyectos from './modulos/PantallaProyectos';
import styles from './estilos.js';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <PantallaProyectos /> 
    </SafeAreaView>
  );
}
