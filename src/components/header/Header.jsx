import { View, Text, TextInput } from 'react-native'
import { header } from './header'
const Header = () => {
  return (
    <View style={header.header_container}>
        <View style={header.header_containt}>
            {/* <TextInput placeholder='Search Restrourent..' /> */}
            <TextInput placeholder='Search..' placeholderTextColor={'#fff'} style={header.search}/>

        </View>

       
      
    </View>
  )
}

export default Header