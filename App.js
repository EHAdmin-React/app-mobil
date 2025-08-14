import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, Text, ScrollView} from 'react-native';
import Navigation from './components/Navigation.js';
import styles from './estilos.js';
import { useEffect } from 'react';
import * as NavigationBar from 'expo-navigation-bar';



// Se configurara con el component "Navigation.js"
export default function App() {
  useEffect(() => {
    async function activarPantallaCompleta() {
      // Ocultar y entrar en modo inmersivo
      await NavigationBar.setVisibilityAsync("hidden");
      await NavigationBar.setBehaviorAsync("overlay-swipe");
    }
    activarPantallaCompleta();
  }, []);
  return (
    <SafeAreaView style={styles.container}>
      <Navigation />
    </SafeAreaView>
  );
}
