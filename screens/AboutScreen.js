import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';

const AboutScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Header logo={require('../assets/GH3.png')} />
      
      <View style={styles.content}>
        <Text style={styles.title}>Sobre Nossa Marca</Text>
        
        <Image 
          source={require('../assets/HardRock.jpg')} 
          style={styles.image}
          resizeMode="stretch"
        />
        
        <Text style={styles.text}>
          Desde 1985 trazendo o puro suco do suor, sangue e lágrimas do rock raiz, somente os fortes pisam aqui! ☠️☠️
        </Text>
        
        <Text style={styles.subtitle}>Nossos Lemas</Text>
        <Text style={styles.text}>
          • Ao acordar, tomar 5 ovos crus que nem o Rocky Balboa, ouvindo rock! 🤘{"\n"}
          • Almoçar morcegos no espeto, ouvindo rock! 🤘{"\n"}
          • À tarde, andar pela cidade com o Opalão Poluição, ouvindo rock! 🤘{"\n"}
          • De noite, botar a filhinha para dormir, ouvindo rock! 🤘
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1111',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#333',
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#666',
    marginBottom: 15,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 20,
  },
});

export default AboutScreen;