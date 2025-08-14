import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Image, TouchableOpacity } from 'react-native';
import styles from '../estilos.js';
import * as Animatable from 'react-native-animatable';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const PantallaProyectos = () => {
  const [proyectos, setProyectos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    const obtenerProyectos = async () => {
      try {
        const respuesta = await fetch('https://ehadmin.onrender.com/proyectos');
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

  const estiloEstado = (estado) => {
    switch (estado) {
      case 'En Edicion': return { color: '#6af3f8ff' };
      case 'Terminado': return { color: '#6aff5dff' };
      case 'Render': return { color: '#fd89f7ff' };
      case 'Pendiente': return { color: '#d80808ff' };
      case 'Trabajando': return { color: '#fff3b0ff' };
      default: return { color: 'gray' };
    }
  };


  // Creamos las cartas a mostrar para nuestra FlatList
  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('Tareas', { idProyecto: item.id, nombreProyecto: item.nombre, tipoProyecto: item.tipo_proyecto })}
    >
      <Animatable.View
        animation="fadeInUp"
        delay={index * 100}
        duration={500}
        style={styles.card}
      >
        <Text style={styles.nombre}>Proyecto {item.tipo_proyecto} - {item.nombre}</Text>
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

  return (
    <LinearGradient
      colors={['#420e1eff','#dbbd96ff']}
      style={{ flex: 1, paddingTop: '15%'}}
    >
      <Image
        source={require('../img/EDGAR-WHITE-LOGO.png')}
        style={styles.imgLogo}
      />
      <Text style={styles.tituloTabla}>Lista de Proyectos</Text>
      <FlatList
        style={styles.tabla}
        data={proyectos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{paddingBottom: 150}}
      />
    </LinearGradient>
  );
};

export default PantallaProyectos;
