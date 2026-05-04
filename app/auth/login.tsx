import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useAuthStore } from '../../store/useAuthStore';
import { router } from 'expo-router';
import { useState } from 'react';

export default function LoginScreen() {
  const { signIn, signUp, loading, error } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (isSignUp) {
      await signUp(email, password);
    } else {
      await signIn(email, password);
    }
    router.back();
  };

  const handleGoogleLogin = () => {
    Alert.alert('Coming Soon', 'Google login will be available in the next update!');
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.logo}>🛍️ PriceDrop</Text>
        <Text style={styles.title}>{isSignUp ? 'Create Account' : 'Welcome Back!'}</Text>
        <Text style={styles.subtitle}>
          {isSignUp ? 'Sign up to track price drops' : 'Login to your account'}
        </Text>

        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>⚠️ {error}</Text>
          </View>
        )}

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="you@email.com"
          placeholderTextColor="#bbb"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="••••••••"
          placeholderTextColor="#bbb"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.submitBtn}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.submitText}>{isSignUp ? 'Sign Up' : 'Login'}</Text>
          }
        </TouchableOpacity>

        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.divider} />
        </View>

        <TouchableOpacity style={styles.googleBtn} onPress={handleGoogleLogin}>
          <Text style={styles.googleText}>🔵 Continue with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsSignUp(!isSignUp)}>
          <Text style={styles.switchText}>
            {isSignUp ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EE4D2D', justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 24 },
  logo: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 16, color: '#EE4D2D' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#222', textAlign: 'center', marginBottom: 4 },
  subtitle: { color: '#888', textAlign: 'center', marginBottom: 20 },
  errorBox: { backgroundColor: '#fff0ee', borderRadius: 8, padding: 10, marginBottom: 12 },
  errorText: { color: '#EE4D2D', fontSize: 13 },
  label: { fontSize: 13, fontWeight: '600', color: '#444', marginBottom: 6 },
  input: { borderWidth: 1.5, borderColor: '#eee', borderRadius: 10, padding: 12, fontSize: 15, color: '#222', marginBottom: 14 },
  submitBtn: { backgroundColor: '#EE4D2D', borderRadius: 24, padding: 14, alignItems: 'center', marginTop: 4, marginBottom: 16 },
  submitText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  divider: { flex: 1, height: 1, backgroundColor: '#eee' },
  dividerText: { marginHorizontal: 10, color: '#aaa', fontSize: 13 },
  googleBtn: { borderWidth: 1.5, borderColor: '#ddd', borderRadius: 24, padding: 14, alignItems: 'center', marginBottom: 16 },
  googleText: { color: '#444', fontWeight: '600', fontSize: 15 },
  switchText: { color: '#EE4D2D', textAlign: 'center', fontSize: 13 },
});