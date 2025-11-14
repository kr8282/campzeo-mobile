import axios from 'axios';

import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, Text, View } from 'react-native';
import { Button, Input, Separator, YStack } from 'tamagui';
import { gallaryType } from '../../types/types';
// import { login } from '../api/login-api';
// import { useEffect } from 'react';
export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();


}
  const [user, setUser] = useState(null);
  
  const [gallary, setGallary] = useState<gallaryType[]>([]);


// GALLARY_URL

useEffect(() => { 
const fetchGallary = async () => {
  try {
    // http://localhost:5000
    // ${process.env.GALLARY_URL}
    const response = await axios.get<gallaryType[]>(`http://localhost:5000/gallary`);
    return setGallary(response.data);
      } catch (error) {
    return console.error('Error fetching gallary data:', error);
  } 
};
fetchGallary();

}, []);




  // login trash
  // async function handleLogin() {
  //   setError("");

  //   if (!username || !password) {
  //     setError("Email and password are required");
  //     return;
  //   }

  //   try {
  //     const result = await login(username, password);
  //     console.log("Login success:", result);

  //     if (result.isSuccess === true) {
  //       router.replace('/(tabs)');
  //     } else {
  //       setError("Invalid email / password");
  //     }

  //   } catch (ex) {
  //     const msg = ex instanceof Error ? ex.message : "Unexpected error";
  //     setError(msg);
  //   }
  // }

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={['#ffb07c', '#fff', '#ffe2d0']}
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <BlurView
          intensity={50}
          tint="light"
          style={{
            width: '85%',
            maxWidth: 400,
            borderRadius: 16,
            overflow: 'hidden',
            padding: 20,
            backgroundColor: 'rgba(255,255,255,0.65)',
            shadowColor: '#000',
            shadowOpacity: 0.15,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: 3 },
          }}
        >
          <YStack>
            <Image
              source={require('../../assets/logo-1.png')}
              style={{ width: 140, height: 40, alignSelf: 'center', marginBottom: 25 }}
              resizeMode="contain"
            />

            <Input
              placeholder="Email"
              value={username}
              onChangeText={setUsername}
              size="$4"
              mb="$3"
            />

            <Input
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              size="$4"
              mb="$4"
            />

            <Button
              size="$4"
              bg="$orange7"
              pressStyle={{ scale: 0.97 }}
              borderRadius="$8"
              // onPress={handleLogin}
            >
              Log In
            </Button>


              {gallary.map((item) => (
                <View key={item.id}>
                  <Text>{item.id}</Text>
                </View>
                
              ))}
            {error ? (
              <Text style={{ color: 'red', textAlign: 'center', marginTop: 12 }}>
                {error}
              </Text>
            ) : null}

            <Separator my="$4" />
          </YStack>
        </BlurView>
      </LinearGradient>
    </View>
  );
}
