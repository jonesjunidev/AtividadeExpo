import React from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';

const Header = ({ logo }) => {
  // Componente funcional que recebe 'logo' como prop
  return (
    <View style={styles.header}>
      {/* Container do cabeçalho */}
      <Image 
        source={logo} 
        style={styles.logo} 
        resizeMode="contain"
        />
     {/* Imagem que mantém proporção dentro do espaço */}
    <Text style={styles.title}>Do Rock</Text>

    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'left', 
    padding: 12,      
    backgroundColor: '#1111', 
  },
  logo: {
    width: 150,         
    height: 50,       
  },
    title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 10,
    color: 'white',
  }
});

export default Header;