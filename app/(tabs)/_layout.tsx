import { Ionicons } from "@expo/vector-icons";
import * as Notifications from "expo-notifications";
import { Tabs, useRouter } from "expo-router";
import * as React from "react";
import { useEffect } from "react";
import { Alert, Image, Pressable, TouchableOpacity, View } from "react-native";
import { Avatar, AvatarFallback, AvatarImage } from 'tamagui';
//import Profile from "../screens/Profile";
  
export default function TabsLayout() {
 const router = useRouter()

  const handlePress = () => {
    // Navigate to your internal page
    router.push('/screens/Profile') // 👈 path to your page inside app/
  }

  const [scheduling, setScheduling] = React.useState(false);
    const handleIconPress = () => {
    Alert.alert('no messages yet')
  }

    useEffect(() => {
    const requestPermissions = async () => {
      const { status } = await Notifications.requestPermissionsAsync()
      if (status !== 'granted') {
        alert('Please enable notifications')
      }
    }
    requestPermissions()
  }, [])

  
  const triggerLocalNotification = React.useCallback(async () => {
    try {
      setScheduling(true);
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Hello from CampZeo",
          body: "I am Kunal",
        },
        trigger: { seconds: 1 },
      });
    } catch {
      // ignore
    } finally {
      setScheduling(false);
    }
  }, []);

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerTitle: "",
        headerLeft: () => (
          <View style={{ paddingLeft: 16 }}>
            <Image
              source={require("../../assets/logo-1.png")}
              style={{ width: 100, height: 28, borderRadius: 6 }}
              resizeMode="contain"
            />
          </View>
        ),
        headerRight: () => (
          <View style={{ flexDirection: "row", gap: 16, paddingRight: 16, marginTop: 4 }}>

            <TouchableOpacity accessibilityLabel="Messages">
              <Ionicons name="chatbubble-ellipses-outline" size={20} 
              onPress={handleIconPress}/>
            </TouchableOpacity>
            <TouchableOpacity
              accessibilityLabel="Notifications"
              onPress={triggerLocalNotification}
              disabled={scheduling}
            >
              <Ionicons name="notifications-outline" size={20} />
            </TouchableOpacity>

            <Pressable onPress={handlePress}>
                <Avatar circular size="$2">
      <AvatarImage src="https://i.pravatar.cc/100" />
      <AvatarFallback backgroundColor="$gray5"></AvatarFallback>
    </Avatar>
            </Pressable>


          </View>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={color} size={18} />
          ),
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          title: "Contact",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="call" color={color} size={18} />
          ),
        }}
      />
      <Tabs.Screen
        name="campaign"
        options={{
          title: "Campaign",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="flag" color={color} size={18} />
          ),
        }}
      />
        <Tabs.Screen
        name="logs"
        options={{
          title: "Logs",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="document-text" color={color} size={18} />
          ),
        }}
      />
           <Tabs.Screen
        name="accounts"
        options={{
          title: "Accounts",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" color={color} size={18} />
          ),
        }}
      />
         <Tabs.Screen
        name="analytics"
        options={{
          title: "Analytics",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="stats-chart" color={color} size={18} />
          ),
        }}
      />
   
    </Tabs>
  );
}
 


