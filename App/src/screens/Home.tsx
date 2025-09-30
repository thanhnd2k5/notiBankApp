import React from 'react'
import { NotificationTest } from '@/components/NotificationTest'
import { Text, View } from 'react-native'

const Home = () => {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Home Screen</Text>
            <NotificationTest />
        </View> 
    )
}

export default Home