import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={[styles.retangulo]} >
      <Image source={require('./assets/avatar.png')}
      style={styles.avatar}
      resizeMode = "contain"
      />
       <Text style={styles.texto}>Dev Maria Eduarda</Text>
       <Text style={styles.textoPequeno}>Full Stack Developer</Text>

      {/* Botões de Redes Sociais */}

       <View style={styles.socialRow}>
      <TouchableOpacity style={styles.socialButton}>
        <FontAwesome name='github' size={40} color= "#020202" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <FontAwesome name='linkedin' size={40} color= "#070707" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <FontAwesome name='envelope' size={40} color= "#000000" />
      </TouchableOpacity>
      </View>
  
       </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ff437b3a',
    alignItems: 'center',
    marginTop: 50,
  },

  retangulo: {
    width: 300,
    height: 500,
    marginTop: 135,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    flexDirection: 'column', 
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },

  texto: {
    color: '#000000',
    fontSize: 25,
    fontWeight: 'bold',
    marginHorizontal: 15, 
  },

  textoPequeno: {
    color: '#000000',
    fontSize: 18,
    marginTop: 10,
    marginBottom: 20, 
  },

  avatar: {
    width: 200,
    height: 150,
    borderRadius: 75,
    marginBottom: 20, 
  },

socialRow: {
  flexDirection: 'row', 
  justifyContent: 'center', 
  gap: 15,
  marginBottom: 30,
 },

 socialButton: {
  width: 60, 
  height: 50, 
  borderRadius: 12, 
  justifyContent: 'center', 
  alignItems: 'center',  
 },
});