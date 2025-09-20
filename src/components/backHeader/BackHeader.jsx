import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { back } from './back'
import { useNavigation } from '@react-navigation/native'

const BackHeader = () => {
    const navigation = useNavigation()
  return (
    <View style={back.back_container}>
      <TouchableOpacity onPress={() => navigation.navigate('Restrourent')}>
        <View style={back.img_container}>
            <Image style={back.img} source={require('../../assets/back-button.png')}/>
        </View>
      </TouchableOpacity>
    </View>
  )
}

export default BackHeader