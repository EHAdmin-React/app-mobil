import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column'
  },
  card: {
    backgroundColor: '#f1dc7dff',
    marginBottom: 10,
    padding: 15,
    borderRadius: 10
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  estado: {
    fontSize: 14,
    color: '#3d8fc6ff'
  },
  loader: {
    flex: 1,
    justifyContent: 'center'
  },

//   titulo tabla
tituloTabla:{
    marginLeft: '23%',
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
}
});
