import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
} from "react-native";
import { Colors } from "../../../constants/Colors";
import { Sizes } from "../../../constants/Sizes";
import Button from "../../Button";
import Input from "../../Layout/InputValue/Input";
import { LinearGradient } from "expo-linear-gradient";

export default function RegisterScreen({ navigation }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!fullName) {
      newErrors.fullName = "Họ tên là bắt buộc";
    }

    if (!email) {
      newErrors.email = "Email là bắt buộc";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email không hợp lệ";
    }

    if (!password) {
      newErrors.password = "Mật khẩu là bắt buộc";
    } else if (password.length < 6) {
      newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Xác nhận mật khẩu là bắt buộc";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Mật khẩu không khớp";
    }

    if (!agreedToTerms) {
      newErrors.terms = "Bạn phải đồng ý với điều khoản";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = () => {
    if (validateForm()) {
      // Handle register logic
      console.log("Register with:", { fullName, email, password });
      navigation.navigate("Home"); // Chuyển đến trang Home sau khi đăng ký
    }
  };

  const handleGoogleSignUp = () => {
    console.log("Google sign up");
  };

  const handleFacebookSignUp = () => {
    console.log("Facebook sign up");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo Section */}
        <View style={styles.logoSection}>
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Image
                source={require("../../../assets/images/2024_3_29_638473267422133202_bang-xep-hang-12-cung-hoang-dao.webp")}
                style={styles.logoImage}
                resizeMode="cover"
              />
            </View>
            <LinearGradient
              colors={["#3B82F6", "#1E40AF", "#312E81"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.brandNameGradient}
            >
              <Text style={styles.brandNameText}>AstroDay</Text>
            </LinearGradient>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>Tạo tài khoản mới</Text>

        {/* Form Section */}
        <View style={styles.formSection}>
          <Input
            label="Họ và tên"
            placeholder="Nhập họ và tên của bạn"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
            error={errors.fullName}
          />

          <Input
            label="Email"
            placeholder="Nhập địa chỉ email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />

          <Input
            label="Mật khẩu"
            placeholder="Nhập mật khẩu"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
            error={errors.password}
          />

          <Input
            label="Xác nhận mật khẩu"
            placeholder="Nhập lại mật khẩu"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={true}
            error={errors.confirmPassword}
          />

          {/* Terms and Conditions */}
          <View style={styles.termsContainer}>
            <TouchableOpacity
              style={styles.checkbox}
              onPress={() => setAgreedToTerms(!agreedToTerms)}
            >
              <View
                style={[
                  styles.checkboxBox,
                  agreedToTerms && styles.checkboxChecked,
                ]}
              >
                {agreedToTerms && <Text style={styles.checkmark}>✓</Text>}
              </View>
            </TouchableOpacity>
            <View style={styles.termsText}>
              <Text style={styles.termsNormal}>Tôi đã đọc và đồng ý với </Text>
              <TouchableOpacity>
                <Text style={styles.termsLink}>Điều khoản sử dụng</Text>
              </TouchableOpacity>
              <Text style={styles.termsNormal}> và </Text>
              <TouchableOpacity>
                <Text style={styles.termsLink}>Chính sách bảo mật</Text>
              </TouchableOpacity>
            </View>
          </View>
          {errors.terms && <Text style={styles.errorText}>{errors.terms}</Text>}

          {/* Register Button */}
          <Button
            title="Đăng Ký"
            onPress={handleRegister}
            style={styles.registerButton}
          />

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>hoặc đăng ký với</Text>
            <View style={styles.divider} />
          </View>

          {/* Social Login */}
          <View style={styles.socialContainer}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={handleGoogleSignUp}
            >
              <Text style={styles.socialIcon}>G</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={handleFacebookSignUp}
            >
              <Text style={styles.socialIcon}>f</Text>
            </TouchableOpacity>
          </View>

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Đã có tài khoản? </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text style={styles.loginLink}>Đăng nhập</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Sizes.lg,
  },

  // Logo Section
  logoSection: {
    alignItems: "center",
    paddingTop: Sizes.xl,
    paddingBottom: Sizes.lg,
  },
  logoContainer: {
    alignItems: "center",
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Sizes.sm,
    elevation: 3,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    overflow: "hidden",
  },
  logoImage: {
    width: "100%",
    height: "100%",
    borderRadius: 50,
    resizeMode: "cover",
  },

  brandNameGradient: {
    paddingHorizontal: Sizes.md,
    paddingVertical: Sizes.xs,
    borderRadius: 20,
    marginTop: Sizes.xs,
    elevation: 5,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  brandNameText: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 2,
    textAlign: "center",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3,
    fontFamily: Platform.OS === "ios" ? "Helvetica Neue" : "Roboto",
  },

  // Title
  title: {
    fontSize: Sizes.fontXl,
    fontWeight: "bold",
    color: Colors.textPrimary,
    textAlign: "center",
    marginBottom: Sizes.lg,
  },

  // Form Section
  formSection: {
    flex: 1,
  },

  // Terms
  termsContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Sizes.lg,
  },
  checkbox: {
    marginRight: Sizes.sm,
    marginTop: 2,
  },
  checkboxBox: {
    width: 18,
    height: 18,
    borderWidth: 2,
    borderColor: Colors.border,
    borderRadius: 3,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.white,
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  checkmark: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: "bold",
  },
  termsText: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
  termsNormal: {
    fontSize: Sizes.fontSm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  termsLink: {
    fontSize: Sizes.fontSm,
    color: Colors.primary,
    fontWeight: "600",
    lineHeight: 20,
  },
  errorText: {
    fontSize: Sizes.fontXs,
    color: Colors.error,
    marginBottom: Sizes.sm,
  },

  // Register Button
  registerButton: {
    marginBottom: Sizes.xl,
  },

  // Divider
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Sizes.lg,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.separator,
  },
  dividerText: {
    fontSize: Sizes.fontSm,
    color: Colors.textSecondary,
    marginHorizontal: Sizes.md,
  },

  // Social Login
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Sizes.lg,
    marginBottom: Sizes.xl,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
    elevation: 2,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  socialIcon: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.textPrimary,
  },

  // Login Link
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: Sizes.lg,
  },
  loginText: {
    fontSize: Sizes.fontSm,
    color: Colors.textSecondary,
  },
  loginLink: {
    fontSize: Sizes.fontSm,
    color: Colors.primary,
    fontWeight: "600",
  },
});
