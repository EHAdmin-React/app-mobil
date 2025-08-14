import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import PantallaProyectos from '../modulos/PantallaProyectos';
import PantallaTareas from '../modulos/PantallaTareas';

const Stack = createStackNavigator();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Proyectos"
          component={PantallaProyectos}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Tareas"
          component={PantallaTareas}
          options={({ route }) => ({
            headerShown: false
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
