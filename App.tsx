import { View, Text } from 'react-native'
import RootNavigation from './src/AppNavigation/RootNavigation'
import { Provider } from 'react-redux'
import store from './src/store/store'
const App = () => {
  return (
   <>
   <Provider store={store}>
   <RootNavigation/>
   </Provider>
   </>
  )
}

export default App