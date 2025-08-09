import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Image } from 'react-native';

import styles from '../estilos.js';

import * as Animatable from 'react-native-animatable';
import { LinearGradient } from 'expo-linear-gradient';
import { TouchableOpacity } from 'react-native';


const PantallaProyectos = () => {
  const [proyectos, setProyectos] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Aqui consumimos nuestra api, que nos da el server de render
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
  
  // Esta función puede ir al inicio del archivo o cerca de tu componente, sirve para cambiar el color de las letras
  const estiloEstado = (estado) => {
    switch (estado) {
        case 'En Edicion':
          return { color: '#6af3f8ff' };
        case 'Terminado':
          return { color: '#6aff5dff' };
        case 'Render':
          return { color: '#fd89f7ff' };
        case 'Pendiente':
          return { color: '#d80808ff' };
      case 'Trabajando':
        return { color: '#fff3b0ff' };
      default:
        return { color: 'gray' };
    }
  };

  // Desplegamos nuestros proyectos
  // Esto se mandara de regreso, aqui es donde asignamos los valores en el lugar correspondiente
  const renderItem = ({ item, index }) => (
     <TouchableOpacity onPress={() => console.log(item.id)}>
      
      {/* Aqui es para la animacion de entrada en la tabla */}
      <Animatable.View
        animation="fadeInUp"
        delay={index * 100}
        duration={500}
        // Estilo de nuestra carta 
        // Con este asignamos como muestra en pantalla cafa proyecto enlistado en la BD
        style={styles.card}
      >
        {/* Nombre de los proyectos */}
        <Text style={styles.nombre}>Proyecto {item.tipo_proyecto} - {item.nombre}</Text>
        {/* Estado del proyecto, pendiente, terminado, etc */}
        <Text style={styles.estado}>
          Estado: 
          
            <Text style={[styles.estiloEstado, estiloEstado(item.estado)]}>  {item.estado}  </Text> 
        </Text>
      </Animatable.View>
    </TouchableOpacity>
  );

  if (cargando) {
    return <ActivityIndicator size="large" style={styles.loader} />;
  }
  
  // regresamos nuestra tabla armada y estilizada
  return (
    // Agregamos nuestro gradient
    <LinearGradient
      colors={['#420e1eff','#dbbd96ff']}
      style={{ flex: 1, paddingTop: '15%'}}
    >
      {/* Imagen de logotipo */}
      <Image
          source={require('../img/EDGAR-WHITE-LOGO.png')}
          style={styles.imgLogo}
        />

        {/* Aqui creamos nuestra tabla que se mostrará en pantalla */}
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
