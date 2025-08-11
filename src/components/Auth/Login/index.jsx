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

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!agreedToTerms) {
      newErrors.terms = "You must agree to the terms";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignIn = () => {
    if (validateForm()) {
      // Handle sign in logic
      console.log("Sign in with:", { email, password });
      navigation.navigate("Home"); // Chuyển đến trang Home
    }
  };

  const handleGoogleSignIn = () => {
    console.log("Google sign in");
  };

  const handleFacebookSignIn = () => {
    console.log("Facebook sign in");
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
                source={require("../../../assets/images/2024_3_29_638473267422133202_bang-xep-hang-12-cung-hoang-dao.webp")} // đường dẫn đến file ảnh trong dự án
                style={styles.logoImage}
                resizeMode="cover" // để ảnh không bị méo
              />
            </View>
            <LinearGradient
              colors={["#3B82F6", "#1E40AF", "#312E81"]} // Gradient xanh từ sáng đến tối
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.brandNameGradient}
            >
              <Text style={styles.brandNameText}>AstroDay</Text>
            </LinearGradient>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>Đăng nhập vào tài khoản của bạn</Text>

        {/* Form Section */}
        <View style={styles.formSection}>
          <Input
            label="Vui lòng nhập email"
            placeholder="Vui lòng nhập email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />

          <Input
            label="Nhập mật khẩu"
            placeholder="Nhập mật khẩu"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
            error={errors.password}
          />

          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Quên mật khẩu?</Text>
          </TouchableOpacity>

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

          {/* Sign In Button */}
          <Button
            title="Sign In"
            onPress={handleSignIn}
            style={styles.signInButton}
          />

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>Hoặc đăng nhập với</Text>
            <View style={styles.divider} />
          </View>

          {/* Social Login */}
          <View style={styles.socialContainer}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={handleGoogleSignIn}
            >
              <Text style={styles.socialIcon}>G</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={handleFacebookSignIn}
            >
              <Text style={styles.socialIcon}>f</Text>
            </TouchableOpacity>
          </View>

          {/* Create Account */}
          <View style={styles.createAccountContainer}>
            <Text style={styles.createAccountText}>Chưa có tài khoản? </Text>
            <TouchableOpacity onPress={() => navigation?.navigate("Register")}>
              <Text style={styles.createAccountLink}>Tạo tài khoản mới</Text>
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
    paddingTop: Sizes.xxl,
    paddingBottom: Sizes.xl,
  },
  logoContainer: {
    alignItems: "center",
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Sizes.md,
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
    borderRadius: 60,
    resizeMode: "cover",
  },

  brandName: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1E40AF", // Xanh đậm như bầu trời đêm
    letterSpacing: 3,
    textAlign: "center",
    marginTop: Sizes.sm,
    textShadowColor: "rgba(59, 130, 246, 0.6)",
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 6,
    fontFamily: Platform.OS === "ios" ? "Helvetica Neue" : "Roboto",
  },

  // Title
  title: {
    fontSize: Sizes.fontXl,
    fontWeight: "bold",
    color: Colors.textPrimary,
    textAlign: "center",
    marginBottom: Sizes.xl,
  },

  // Form Section
  formSection: {
    flex: 1,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginBottom: Sizes.lg,
  },
  forgotPasswordText: {
    fontSize: Sizes.fontSm,
    color: Colors.textSecondary,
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

  // Sign In Button
  signInButton: {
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

  // Create Account
  createAccountContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: Sizes.lg,
  },
  createAccountText: {
    fontSize: Sizes.fontSm,
    color: Colors.textSecondary,
  },
  createAccountLink: {
    fontSize: Sizes.fontSm,
    color: Colors.primary,
    fontWeight: "600",
  },
  brandNameGradient: {
    paddingHorizontal: Sizes.lg,
    paddingVertical: Sizes.sm,
    borderRadius: 25,
    marginTop: Sizes.sm,
    elevation: 5,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  brandNameText: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 3,
    textAlign: "center",
    textShadowColor: "rgba(0, 0, 0, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3,
    fontFamily: Platform.OS === "ios" ? "Helvetica Neue" : "Roboto",
  },
});
