import { View, Text } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'
import Login from '../screens/login/Login'
import Register from '../screens/register/Register'
import Restrourent from '../screens/restrourent/Restrourent'
import Menus from '../screens/menus/Menus'
import Orders from '../screens/order/Orders'
import Delivery from '../screens/delivery/Delivery'
const Stack = createNativeStackNavigator()
const RootNavigation = () => {
  return (
    <>
    <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen name='Login' component={Login} options={{headerShown:false}}/>
            <Stack.Screen name='Register' component={Register}/>
            <Stack.Screen name='Restrourent' component={Restrourent} options={{headerShown:false}}/>
            <Stack.Screen name='Menus' component={Menus} options={{headerShown:false}}/>
            <Stack.Screen name='Order' component={Orders} options={{headerShown:false}}/>
            <Stack.Screen name='Delivery' component={Delivery} options={{headerShown:false}}/>

        </Stack.Navigator>

    </NavigationContainer>
    </>
  )
}

export default RootNavigation