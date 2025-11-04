import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

// O nosso componente principal da tela
const LoginScreen = () => {
  // Estados: Variáveis que o React Native monitora
  const [email, setEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [telaAtiva, setTelaAtiva] = useState('login'); // 'login' ou 'otp'
  const [codigoGerado, setCodigoGerado] = useState("");

  // ------------------------------------
  // Funções de Lógica (Simulação)
  // ------------------------------------

  const gerarOTP = () => {
    // SIMULAÇÃO: Gera um número aleatório de 6 dígitos
    const novoCodigo = Math.floor(100000 + Math.random() * 900000).toString();
    setCodigoGerado(novoCodigo);
    // Em uma aplicação real, este código seria enviado!
    console.log("CÓDIGO OTP GERADO (simulação): " + novoCodigo);
    return novoCodigo;
  };

  const handleEnviarCodigo = () => {
    if (!email) {
      Alert.alert('Erro', 'Por favor, digite seu e-mail ou telefone.');
      return;
    }

    // 1. Gerar o código e simular o envio
    const codigo = gerarOTP();

    // 2. Mudar para a tela de verificação
    setTelaAtiva('otp');

    // Alerta mostrando o código (apenas para SIMULAÇÃO em aula)
    Alert.alert(
      'Código Enviado',
      `Diva seu código é ${codigo}.`
    );
  };

  const handleVerificarCodigo = () => {
    if (otpCode.length !== 6) {
      Alert.alert('Erro', 'O código deve ter 6 dígitos.');
      return;
    }

    // 1. Lógica principal: Comparar o que o usuário digitou com o código gerado
    if (otpCode === codigoGerado) {
      Alert.alert('Parabens mulher', 'Login realizado com sucesso! Bem-vinda!');
      // Aqui, você faria a navegação para a tela principal
    } else {
      Alert.alert('Deu errado fia', 'Código OTP inválido. Tente novamente.');
      setOtpCode(""); // Limpa o campo para nova tentativa
    }
  };

  // ------------------------------------
  // Renderização das Telas
  // ------------------------------------

  // Tela 1: Solicitar E-mail/Telefone
  const renderLoginTela = () => (
    <View style={styles.container}>
      <Text style={styles.title}>Acesse sua Conta</Text>
      <Text style={styles.subtitle}>Informe seu e-mail para receber o código acesso.</Text>

      <TextInput
        style={styles.input}
        placeholder="Seu e-mail ou telefone"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleEnviarCodigo}
      >
        <Text style={styles.buttonText}>Receber Código OTP</Text>
      </TouchableOpacity>
    </View>
  );

  // Tela 2: Inserir o Código OTP
  const renderOTPTela = () => (
    <View style={styles.container}>
      <Text style={styles.title}>Verificação de Código</Text>
      <Text style={styles.subtitle}>
        Digite o código de 6 dígitos enviado para: **{email}**
      </Text>

      {/* Para iniciantes, vamos usar um único campo de texto,
          mas configurado para parecer um campo OTP (código numérico).
      */}
      <TextInput
        style={styles.otpInput}
        placeholder="------"
        keyboardType="numeric"
        maxLength={6}
        value={otpCode}
        onChangeText={setOtpCode}
        textAlign='center' // Centraliza o texto no campo
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleVerificarCodigo}
      >
        <Text style={styles.buttonText}>Verificar e Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => handleEnviarCodigo()}>
        <Text style={styles.reenviarText}>Reenviar Código</Text>
      </TouchableOpacity>
    </View>
  );

  // O componente renderiza a tela que estiver ativa
  if (telaAtiva === 'login') {
    return renderLoginTela();
  } else {
    return renderOTPTela();
  }
};

// ------------------------------------
// Estilos (StyleSheet)
// ------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1, // Faz a tela ocupar todo o espaço
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#d0abf4ff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  otpInput: {
    width: '80%',
    height: 60,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#9500ffff',
    fontSize: 28,
    letterSpacing: 10, // Simula o espaçamento entre os dígitos
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#d176f8ff',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  reenviarText: {
    color: '#ff00b3ff',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;