import { View, Text, Image, TouchableOpacity } from 'react-native';
import { delevery } from './delivery';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';

const Delivery = () => {
  const navigation = useNavigation();
  const route = useRoute()
  const {totalPrice} = route?.params
  return (
    <SafeAreaView style={delevery.delevery_container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={delevery.back}>{'<--'}</Text>
      </TouchableOpacity>

      <View style={delevery.delevery_details_box} >
        <View style={delevery.delevery_details}>
          <Text style={delevery.your_delevery_text}>Your Delevery Details</Text>
          <View style={delevery.delevery_details_price}>
            <Text style={delevery.totalPrice_text}>Tatol Price</Text>
            <Text  style={delevery.totalPrice_text}>{totalPrice}</Text>

          </View>
          <View style={delevery.delevery_details_price}>
            <Text style={delevery.totalPrice_text}>State</Text>
            <Text  style={delevery.totalPrice_text}>{'Madhya Pradesh'}</Text>

          </View>
          <View style={delevery.delevery_details_price}>
            <Text style={delevery.totalPrice_text}>City</Text>
            <Text  style={delevery.totalPrice_text}>{'Indore'}</Text>

          </View>
          <View style={delevery.delevery_details_price}>
            <Text style={delevery.totalPrice_text}>Area</Text>
            <Text  style={delevery.totalPrice_text}>{'Bholaram Ustad Marg'}</Text>

          </View>

        </View>

      </View>
      
    </SafeAreaView>
  );
};

export default Delivery;
