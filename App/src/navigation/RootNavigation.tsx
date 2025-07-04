import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from '@/screens/Home'

type RootStackParamList = {
    Home: undefined;
}

const Stack = createNativeStackNavigator<RootStackParamList>()

const RootNavigation = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={Home} />
        </Stack.Navigator>
    )
}

export default RootNavigation