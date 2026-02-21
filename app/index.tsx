import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Button,
    Image,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import SearchBar from '../components/SearchBar';

export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [inputText, setInputText] = useState('');

  const showAlert = () => {
    Alert.alert('Alert', 'Modal was closed!');
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    showAlert();
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >

      <ScrollView contentContainerStyle={styles.scrollView}>
        <View style={styles.section}>
          <Text style={styles.title}>Home Screen</Text>
          
          <Image
            source={require('../assets/images/potato.png')}
            style={styles.image}
          />
        </View>


        <SearchBar />


        <View style={styles.section}>
          <Button
            title="Go to Orders"
            onPress={() => router.push('/orders')}
          />
        </View>


        <View style={styles.formSection}>
          <Text style={styles.subtitle}>Form Example:</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter text here..."
            value={inputText}
            onChangeText={setInputText}
          />
          <TouchableOpacity 
            style={styles.touchableButton}
            onPress={() => Alert.alert('Input Value', inputText || 'No input provided')}
          >
            <Text style={styles.touchableButtonText}>Submit</Text>
          </TouchableOpacity>
        </View>


        <View style={styles.section}>
          <Button
            title="Show Modal"
            onPress={() => setModalVisible(true)}
          />
        </View>


        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={handleCloseModal}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalText}>This is a modal</Text>
              <Button title="Close" onPress={handleCloseModal} />
            </View>
          </View>
        </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flexGrow: 1,
    padding: 20,
  },
  section: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  image: {
    width: 300,
    height: 200,
    borderRadius: 10,
  },
  formSection: {
    marginBottom: 30,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  touchableButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  touchableButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  modalText: {
    fontSize: 18,
    marginBottom: 20,
  },
});