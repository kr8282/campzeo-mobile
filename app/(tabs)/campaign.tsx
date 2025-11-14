import React from 'react'
//import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import CampaignDetails from '../screens/CampaignDetails'
import CampaignForm from '../screens/CampaignForm'
import CampaignPost from '../screens/CampaignPost'

const Stack = createNativeStackNavigator()

export default function Campaign() {
  return (
    //<NavigationContainer>
   
      <Stack.Navigator initialRouteName="Form">
        <Stack.Screen name="Form" component={CampaignForm} options={{ headerShown: false }} />
        <Stack.Screen name="Details" component={CampaignDetails} options={{ headerShown: false }} />
       <Stack.Screen name="Post" component={CampaignPost} />
      </Stack.Navigator>
    //</NavigationContainer>
   
  )
}
