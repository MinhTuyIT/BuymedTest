
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React, { createRef } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import LoadingPage, { LoadingPageRef } from '../components/LoadingPage';
import { navigationRef } from '../navigation/NavigationActions';
import { persistor, store } from '../redux/store';
import { HomeScreen } from '../screens';

export const enableProvider = {
  stripe: true,
  actionSheet: true,
  theme: true,
};

const Stack = createStackNavigator();
export const loadingPageRef = createRef<LoadingPageRef>();
const AppContainer = () => {

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <NavigationContainer ref={navigationRef}>
            <Stack.Navigator>
              <Stack.Screen options={{ title: 'Medicines' }} name="Home" component={HomeScreen} />
            </Stack.Navigator>
            <Stack.Screen name="home" component={HomeScreen}/>
            <LoadingPage ref={loadingPageRef} />
          </NavigationContainer>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

export default AppContainer;
