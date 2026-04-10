import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
// Componentes básicos do React Native:
// - View: container para outros componentes (como div no HTML)
// - Text: exibe textos
// - Image: exibe imagens
// - ScrollView: permite rolagem do conteúdo
// - StyleSheet: para estilização

import Header from '../components/Header';
// Importa nosso componente de cabeçalho personalizado

const HomeScreen = () => {
  // Componente da tela inicial
  return (
    <ScrollView style={styles.container}>
      {/* ScrollView permite rolar quando o conteúdo é maior que a tela */}
      <Header logo={require('../assets/GH3.png')} />
      {/* Componente Header com a logo */}
      
      <Image 
        source={require('../assets/HardRock.jpg')} 
        style={styles.banner}
        resizeMode="cover"
        />
        {/* Imagem de banner com ajuste para cobrir o espaço */}
      
      
      <View style={styles.content}>
        {/* Container para o conteúdo textual */}
        <Text style={styles.title}>Aqui é DO ROCK!!!</Text>
        {/* Texto com estilo de título */}
        <Text style={styles.text}>
          Somente camisetas de rock, sem mimimi.{"\n"}
          ☠️☠️🤘🤘☠️☠️
        </Text>
        {/* Texto descritivo */}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  // Objeto de estilos (similar ao CSS)
  container: {
    flex: 1,            // Ocupa todo o espaço disponível
    backgroundColor: '#1111', // Fundo branco
  },
  banner: {
    width: '100%',      // Largura total
    height: 200,        // Altura fixa
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  text: {
    color:'#9b111e',
    textAlign: 'center',
  },
  
});

export default HomeScreen;