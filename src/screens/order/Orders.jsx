import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { order } from './order';
import { useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useMemo } from 'react';

const Orders = () => {
  const { data, total } = useSelector(state => state.menu);
  const navigation = useNavigation()
  console.log(data,'data')

const totalSum = useMemo(() => {
    return data.reduce((acc, item) => acc + item.price, 0);
  }, [data]);
  return (
    <SafeAreaView style={order.order_container}>
      <Text style={order.heading}>Orders</Text>
      <View style={order.order_list}>
        <ScrollView style={{marginBottom:130}}>
            <View style={order.order_list_items}>
          {data?.map(item => (
            <>
              <View style={order.order_list_item} key={item?._id}>
                <View style={order.left_item}>
                  <Text style={order.name}>{item?.name}</Text>
                  <Text style={order.name}>{item?.price}</Text>
                </View>
                <View style={order.right_item}>
                  <TouchableOpacity style={order.plus}>
                    <Text style={order.plus_text}>+</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={order.minus}>
                    <Text style={order.minus_text}>-</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </>
          ))}
          <View style={order.order_total}>
            <TouchableOpacity style={order.order_btn} onPress={() => navigation.navigate('Delivery',{totalPrice:totalSum})}>
              <Text style={order.order_text}>Place Order</Text>
            </TouchableOpacity>
            <View style={order.total_order}>
                <Text style={order.total_price}>{`Total-${totalSum}`}</Text>
            </View>
          </View>
        </View>
        </ScrollView>
      </View>
      <TouchableOpacity onPress={() => navigation.goBack()} style={order.back_btn}><Text style={order.beck}>{'<=='}</Text></TouchableOpacity>
    </SafeAreaView>
  );
};

export default Orders;
