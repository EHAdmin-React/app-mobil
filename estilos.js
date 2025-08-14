import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column'
  },
  card: {
    // Color de las cartas
    backgroundColor: '#4d0b2c6c',
    // backgroundColor: '#4d0b2c6c',
    marginBottom: 10,
    padding: 15,
    // Efecti redindo en las esquinas
    borderRadius: 20
  },
  // Estilo del nombre de la lista en la tabla
  nombre: {
    fontSize: 20,
    color: '#f6f7f8ff',
    fontWeight: 'bold'
  },

// Mostrar estado texto
  estado: {
    fontSize: 14,
    color: '#c1d6e2ff'
  },

  // poner el estado segun el color
  estiloEstado: {
    // backgroundColor: 'grey'
    },
  //
  loader: {
    flex: 1,
    justifyContent: 'center'
  },

//   titulo tabla
tituloTabla:{
    textAlign: 'center',
    // marginLeft: '0%',
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white'
  },

  tabla:{
    padding: 15
  },

  // Logo
  imgLogo:{
    alignSelf: 'center',
    resizeMode: 'contain',
    width: '45%',
    height: '10%'
  },

  btnBack:{
    // Color de las cartas
    backgroundColor: '#4d0b2c6c',
    // backgroundColor: '#4d0b2c6c',
    margin: 10,
    padding: 20,
    // Efecti redindo en las esquinas
    borderRadius: 20
  }

  ,

  btnText:{
    textAlign: 'center',
    fontSize: 14,
    color: '#ffffffff'
}
});
