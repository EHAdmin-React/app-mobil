import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, FlatList, Image, TouchableOpacity } from 'react-native';
import styles from '../estilos';
import * as Animatable from 'react-native-animatable';
import { LinearGradient } from 'expo-linear-gradient';
import { useRoute, useNavigation } from '@react-navigation/native';

const  PantallaTareas = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { idProyecto } = route.params;
  const { nombreProyecto, tipoProyecto } = route.params;
  const [tareas, setTareas] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerTareas = async () => {
      try {
        const respuesta = await fetch(`https://ehadmin.onrender.com/tareasProyectos`);
        const data = await respuesta.json();
        setTareas(data);
      } catch (error) {
        console.error('Error al obtener tareas:', error);
      } finally {
        setCargando(false);
      }
    };

    obtenerTareas();
  });


  const renderItem = ({item, index}) => (
     <TouchableOpacity
      // onPress={() => navigation.navigate('Tareas', { idProyecto: item.id, nombre: item.nombre })}
    >
      <Animatable.View
        animation="fadeInUp"
        delay={index * 100}
        duration={500}
        style={styles.card}>
        <Text style={styles.nombre}>{item[0]}</Text>
      </Animatable.View>
    </TouchableOpacity>
  );

  if (cargando) return <ActivityIndicator size="large" style={styles.loader} />;


  return (
    <LinearGradient
      colors={['#420e1eff','#dbbd96ff']}
      style={{ flex: 1, paddingTop: '15%' }}
    >
      {/* <Image
        source={require('../img/EDGAR-WHITE-LOGO.png')}
        style={styles.imgLogo}
        /> */}
        <Text style={styles.tituloTabla}>{tipoProyecto} - {nombreProyecto}</Text>
        <Text style={styles.tituloTabla}>Lista de Tarea</Text>
       <FlatList
        data={tareas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{paddingBottom: 150}}
      />
      <TouchableOpacity
        style={styles.btnBack}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.btnText}>🔙 Volver</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}


export default  PantallaTareas;