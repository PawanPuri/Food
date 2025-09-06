import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { login } from './login';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../../store/AuthSlice';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  console.log(email)
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { loading, error, token } = useSelector((state) => state.auth);

  const handleLogin = () => {
    dispatch(loginUser({ email, password }))
      .unwrap()
      .then(() => {
        navigation.replace("Restrourent"); 
      })
      .catch(() => {});
  };
  return (
    <View style={login.login_container}>
      <View style={login.login_card}>
        <Image
          style={login.login_img}
          source={require('../../assets/login.png')}
        />

        <View style={login.login_input_box}>
          <TextInput style={login.login_input} placeholder="Enter Email.." onChangeText={setEmail}/>
          <TextInput style={login.login_input} placeholder="Enter Passward" onChangeText={setPassword}/>
        </View>
        <TouchableOpacity style={login.login_btn} onPress={handleLogin}>
          <Text style={login.login_text}>Login</Text>

        </TouchableOpacity>
        
      </View>
    </View>
  );
};

export default Login;
