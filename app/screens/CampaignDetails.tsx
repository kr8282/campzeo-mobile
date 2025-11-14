
//import { format, parseISO } from 'date-fns'
//import { useRouter } from 'expo-router'
import React from 'react'
import { ScrollView } from 'react-native'
import { Card, Separator, Text, XStack, YStack } from 'tamagui'
import tw from "twrnc"
import CampaignTable from './campaignTable'
 

export default function CampaignDetails({ route}: any) {
  const { name, startDate, endDate, description } = route.params
  //const router = useRouter()
 
  //const formattedStart = format(parseISO(startDate), 'dd MMM yyyy')
  //const formattedEnd = format(parseISO(endDate), 'dd MMM yyyy')

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <YStack f={1} p="$6" space="$4" ai="center" bg="$background">
        
        <Text style={tw`font-bold mb-4 text-2xl text-orange-600`}>
          Campaign Details
        </Text>

        <Card width="100%" maxWidth={500} p="$4" br="$4" elevation="$4" backgroundColor="$background">
          <YStack space="$3">
            <Text fontWeight="600" fontSize="$6">Name</Text>
            <Text fontSize="$5">{name}</Text>

            <Separator />

            <XStack justifyContent="space-between">
              <YStack>
                <Text fontWeight="600">Start Date</Text>
                <Text>{startDate}</Text>
              </YStack>
              <YStack>
                <Text fontWeight="600">End Date</Text>
                <Text>{endDate}</Text>
              </YStack>
            </XStack>

            <Separator />
            <YStack>
              <Text fontWeight="600">Description</Text>
              <Text>{description}</Text>
            </YStack>
            <YStack>
            </YStack>
          </YStack>
        </Card>
      </YStack>
       <CampaignTable/>
    </ScrollView>
   
  )
}
