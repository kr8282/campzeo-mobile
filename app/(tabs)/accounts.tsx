import React from 'react'
import { View, Text, Image, TouchableOpacity, Linking } from 'react-native'
import tw from 'twrnc'
import { FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons'

const socialCards = [
  {
    id: 1,
    name: 'John Doe',
    handle: '@johndoe',
    platform: 'Twitter',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    followers: '12.5K',
    url: 'https://twitter.com/johndoe',
  },
  {
    id: 2,
    name: 'Jane Smith',
    handle: '@janesmith',
    platform: 'Instagram',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    followers: '20.1K',
    url: 'https://instagram.com/janesmith',
  },
]

export default function accounts() {
  const openLink = (url: string) => {
    Linking.openURL(url).catch(() => alert('Failed to open URL'))
  }

  return (
    <View style={tw`p-4 bg-gray-100 flex-1`}>
      {socialCards.map(card => (
        <TouchableOpacity
          key={card.id}
          style={tw`bg-white rounded-lg shadow p-4 mb-4 flex-row items-center`}
          onPress={() => openLink(card.url)}
          activeOpacity={0.8}
        >
          <Image source={{ uri: card.avatar }} style={tw`w-16 h-16 rounded-full mr-4`} />
          <View style={tw`flex-1`}>
            <Text style={tw`text-lg font-bold text-gray-900`}>{card.name}</Text>
            <Text style={tw`text-sm text-gray-500 mb-1`}>{card.handle}</Text>
            <View style={tw`flex-row items-center`}>
              <PlatformIcon platform={card.platform} />
              <Text style={tw`ml-2 text-gray-700`}>{card.followers} followers</Text>
            </View>
          </View>
          <FontAwesome name="external-link" size={20} color="#1DA1F2" />
        </TouchableOpacity>
      ))}
    </View>
  )
}

function PlatformIcon({ platform }: { platform: string }) {
  switch (platform.toLowerCase()) {
    case 'twitter':
      return <FontAwesome name="twitter" size={20} color="#1DA1F2" />
    case 'instagram':
      return <FontAwesome name="instagram" size={20} color="#C13584" />
    case 'facebook':
      return <FontAwesome name="facebook" size={20} color="#3b5998" />
    case 'linkedin':
      return <FontAwesome name="linkedin" size={20} color="#0077B5" />
    default:
      return <MaterialCommunityIcons name="web" size={20} color="#777" />
  }
}
