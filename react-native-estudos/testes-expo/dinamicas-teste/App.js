import { StatusBar } from 'expo-status-bar';
import { Button, Image, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';
import Navbar from './src/components/Navbar';
import Blocks from './src/components/Blocks';

// importando img
import Uquiorra from './src/assets/uquiorra.jpg'

export default function App() {
  const [texto, setTexto] = useState()

  function active() {
    setTexto("Clicou")
  }

  const imgLocal = './src/assets/uquiorra.jpg'

  return (
      <ScrollView style={styles.container}>
        <Navbar />

        <Text>Open up App.js to start working on your app!</Text>
        <StatusBar style="auto" />

        {/*Input Texto */}
        <View style={styles.viewDiv}>
          <Text>Digite algo</Text>
          <TextInput style={styles.input} placeholder='Escreva' multiline numberOfLines={4}/>
        </View>

        {/*Input Button */}
        <View style={styles.viewDiv}>
          <Text>Toque no Botão</Text>
          <Button title='Clique aqui' onPress={active}/>
          
          <Text>{texto}</Text>
        </View>

        {/*Input Image */}
        <View style={styles.viewDiv}>
          <Text style={styles.textP}>v Imagem Import</Text>
          <Image style={styles.img} source={Uquiorra}/>

          <Text style={styles.textP}>v Imagem require</Text>
          <Image style={styles.img} source={require('./src/assets/averiguando-possivel-resenha.png')} />

          <Text style={styles.textP}>v Imagem Importada da Web</Text>
          <Image style={styles.img} source={{uri: 'https://img.freepik.com/premium-photo/golden-hour-with-classic-silver-mustang_735318-13179.jpg'}}/>

          <Text style={styles.textP}>v Imagem da Variavel</Text>
          <Image style={styles.img} source={{uri: imgLocal }}/>
        </View>

        <View>
          <Text>Teste Scroll</Text>

          <Blocks />
        </View>
      </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  viewDiv: {
    margin: 10,
    backgroundColor: '#a0c53a',
    padding: 10,
  },
  input: {
    backgroundColor: '#fff',
  },
  textP: {
    padding: 10,
  },
  img: {
    width: 150,
    height: 150,
  },
});
