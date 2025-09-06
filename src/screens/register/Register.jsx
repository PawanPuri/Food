import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import {register} from './register'
const Register = () => {
  return (
    <View style={register.login_container}>
      <View style={register.login_card}>
        <Image
          style={register.login_img}
          source={require('../../assets/login.png')}
        />

        <View style={register.login_input_box}>
          <TextInput style={register.login_input} placeholder="Enter Email.." />
          <TextInput style={register.login_input} placeholder="Enter Passward" />
        </View>
        <TouchableOpacity style={register.login_btn}>
          <Text style={register.login_text}>Login</Text>

        </TouchableOpacity>
        
      </View>
    </View>
  )
}

export default Register