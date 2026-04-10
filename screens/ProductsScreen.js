import React from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
// FlatList é otimizado para listas longas (renderiza apenas itens visíveis)
import Header from '../components/Header';

const products = [
  // Array de objetos com dados dos produtos
  {
    id: '1', // Chave única obrigatória
    name: 'Calcinha Preta',
    description: 'Banda de grandes sucessos. ',
    image: require('../assets/CalcinhaPreta.jpg'),
  },
    {
    id: '2', // Chave única obrigatória
    name: 'Sepultura - Arise',
    description: 'Sucesso da banda, com bangers do começo ao fim.',
    image: require('../assets/SepulturaArise.png'),
  },
    {
    id: '3', // Chave única obrigatória
    name: 'Matanza - Santa Madre',
    description: 'Quando brigas em bar são o suficiente. ',
    image: require('../assets/MatanzaSantaMadre.webp'),
  },
    {
    id: '4', // Chave única obrigatória
    name: 'Angra - Temple of Shadows',
    description: 'Metal espadinha mais brasileiro, impossível.',
    image: require('../assets/AngraToS.webp'),
  },
];

const ProductsScreen = () => {
  return (
    <View style={styles.container}>
      <Header logo={require('../assets/GH3.png')} />
      
      <FlatList
        data={products} // Fonte de dados
        keyExtractor={(item) => item.id} // Extrai chaves únicas
        renderItem={({ item }) => ( // Como renderizar cada item
          <View style={styles.productCard}>
            <Image source={item.image} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productDescription}>{item.description}</Text>
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContent} // Estilo da lista
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1111',
  },
  listContent: {
    padding: 20,
  },
  productCard: {
    marginBottom: 20,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#f9f9f9',
    elevation: 3,
  },
  productImage: {
    width: '100%',
    height: 225,
    resizeMode: "stretch",
  },
  productInfo: {
    padding: 15,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
  },
});

export default ProductsScreen;