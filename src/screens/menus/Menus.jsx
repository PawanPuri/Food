import {
  View,
  Text,
  ActivityIndicator,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { menus } from './munes';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import axios from 'axios';
import BackHeader from '../../components/backHeader/BackHeader';
import FastImage from 'react-native-fast-image';
import { useDispatch, useSelector } from 'react-redux';
import { addMenus } from '../../store/MenuSlice';

const Menus = () => {
  const route = useRoute();
  const { id } = route.params;
  const [loading, setLoading] = useState(true);
  const [menuData, setMenus] = useState([]);
  const dispatch = useDispatch();
  const { data, total } = useSelector(state => state.menu);
  const navigation = useNavigation()

  const getMenusData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://10.0.2.2:3000/menus/${id}`);

      setMenus(response?.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getMenusData();
  }, []);

  

  return (
    <View style={menus.menu_container}>
      <BackHeader />

      <ScrollView>
        <View style={menus.menu_cards}>
          {menuData?.map(item => (
            <View style={menus.menu_card} key={item?._id}>
              <View style={menus.menu_name}>
                <Text style={menus.name}>{item?.name}</Text>
                <Text style={menus.category}>Category : {item?.category}</Text>
                <Text style={menus.desc}>{item?.description}</Text>
                <TouchableOpacity
                  style={menus.buy_btn}
                  onPress={() => dispatch(addMenus(item))}
                >
                  <Text style={menus.buy}>Buy</Text>
                </TouchableOpacity>
              </View>
              <View style={menus.img_box}>
                <Image
                  source={{
                    uri: 'https://w7.pngwing.com/pngs/349/485/png-transparent-hamburger-club-sandwich-submarine-sandwich-sandwich-grilled-sandwich-with-vegetables-food-recipe-cheese-sandwich-thumbnail.png',
                  }}
                  style={menus.img}
                />
              </View>
              <View style={menus.price_box}>
                <Text style={menus.price_name}>{item?.price}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      {total > 0 && (
        <TouchableOpacity style={menus.cart_item} onPress={() => navigation.navigate('Order') }>
          <Text style={menus.cart_text}>{total}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Menus;
