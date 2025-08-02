import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Image } from 'react-native';

import styles from '../estilos.js';

import * as Animatable from 'react-native-animatable';
import { LinearGradient } from 'expo-linear-gradient';
import { TouchableOpacity } from 'react-native';


const PantallaProyectos = () => {
  const [proyectos, setProyectos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerProyectos = async () => {
      try {
        const respuesta = await fetch('https://ehadmin.onrender.com/proyectos'); // Reemplaza esto 👇
        const data = await respuesta.json();
        setProyectos(data);
      } catch (error) {
        console.error('Error al obtener proyectos:', error);
      } finally {
        setCargando(false);
      }
    };

    obtenerProyectos();
  }, []);

  // Desplegamos nuestros proyectos
  const renderItem = ({ item, index }) => (
     <TouchableOpacity onPress={() => console.log(item.id)}>
      <Animatable.View
        animation="fadeInUp"
        delay={index * 100}
        duration={500}
        style={styles.card}
      >
        <Text style={styles.nombre}>{item.nombre}</Text>
        <Text style={styles.estado}>Estado: {item.estado}</Text>
      </Animatable.View>
    </TouchableOpacity>
  );

  if (cargando) {
    return <ActivityIndicator size="large" style={styles.loader} />;
  }
  
  // regresamos nuestra tabla armada y estilizada
  return (
    <LinearGradient
      colors={['#2b2a2a', '#9e4747ff','#ddae67ff']}
      style={{ flex: 1, paddingTop: '15%'}}
    >
      <Image
          source={require('../img/EDGAR-WHITE-LOGO.png')}
          style={styles.imgLogo}
        />
      <Text style={styles.tituloTabla}>
              Lista de Proyectos
          </Text>
      <FlatList style={styles.tabla}
        data={proyectos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{paddingBottom: 150}}
        />
    </LinearGradient>
  );
};


export default PantallaProyectos;
