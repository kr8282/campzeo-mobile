import React, { useState } from "react";
import { View, Text, Image, Pressable, ScrollView } from "react-native";
import tw from "twrnc";
import * as ImagePicker from "expo-image-picker";

export default function Profile() {
  const [avatar, setAvatar] = useState(null);

  const uploadImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  return (
    <ScrollView style={tw`flex-1 bg-gray-100`}>
      
      {/* Header */}
      <View style={tw`items-center py-8 bg-white mb-3`}>
        <Pressable onPress={uploadImage}>
          <Image
            source={{
              uri: avatar || "https://i.pravatar.cc/300",
            }}
            style={tw`w-28 h-28 rounded-full mb-3`}
          />
        </Pressable>

        <Text style={tw`text-xl font-semibold`}>John Doe</Text>
        <Text style={tw`text-gray-500 mt-1`}>johndoe@gmail.com</Text>
      </View>

      {/* Stats */}
     

      {/* Account Section */}
      <View style={tw`bg-white mb-3`}>
        <Text style={tw`text-lg font-semibold px-4 py-3`}>Account</Text>

        <Pressable style={tw`px-4 py-4 border-b border-gray-200`}>
          <Text style={tw`text-base`}>Edit Profile</Text>
        </Pressable>

        <Pressable style={tw`px-4 py-4 border-b border-gray-200`}>
          <Text style={tw`text-base`}>Change Password</Text>
        </Pressable>

        <Pressable style={tw`px-4 py-4`}>
          <Text style={tw`text-base`}>Privacy Settings</Text>
        </Pressable>
      </View>

      {/* Logout Button */}
      <Pressable style={tw`mx-5 my-5 bg-orange-600 py-3 rounded-lg items-center`}>
        <Text style={tw`text-white text-lg font-semibold`}>Log Out</Text>
      </Pressable>

    </ScrollView>
  );
}
