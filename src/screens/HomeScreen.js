import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Colors } from '../constants/Colors';
import { Sizes } from '../constants/Sizes';

export default function HomeScreen({ navigation }) {
  const handleNavigateToDetails = () => {
    navigation.navigate('Details', {
      title: 'Thông tin chi tiết',
      message: 'Đây là trang chi tiết'
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Chào mừng đến với ứng dụng!</Text>
        <Text style={styles.subtitle}>
          Đây là một ứng dụng React Native được xây dựng với cấu trúc chuẩn
        </Text>
        
        <TouchableOpacity 
          style={styles.button}
          onPress={handleNavigateToDetails}
        >
          <Text style={styles.buttonText}>Xem Chi Tiết</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Sizes.lg,
  },
  title: {
    fontSize: Sizes.fontTitle,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Sizes.md,
  },
  subtitle: {
    fontSize: Sizes.fontMd,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Sizes.xl,
    lineHeight: 24,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Sizes.xl,
    paddingVertical: Sizes.md,
    borderRadius: Sizes.radiusMd,
    elevation: 2,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: Colors.white,
    fontSize: Sizes.fontLg,
    fontWeight: '600',
  },
});