import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import { Platform, Pressable } from 'react-native';
import { Button, Input, Label, ScrollView, Text, TextArea, XStack, YStack } from 'tamagui';
import tw from 'twrnc';

//import { config } from '../tamagui.config' // your Tamagui config file

export default function ProjectForm({ navigation }: any) {
  const [name, setName] = useState('')
  const [startDate, setStartDate] = useState<Date | null>(null)
  const [endDate, setEndDate] = useState<Date | null>(null)
  const [description, setDescription] = useState('')
  const [showStartPicker, setShowStartPicker] = useState(false)
  const [showEndPicker, setShowEndPicker] = useState(false)

  const formatDate = (date: Date | null) => {
    if (!date) return ''
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const onChangeStart = (_event: any, selectedDate?: Date) => {
    // On Android, picker closes automatically. On iOS, keep it open.
    if (Platform.OS === 'android') setShowStartPicker(false)
    if (selectedDate) setStartDate(selectedDate)
  }

  const onChangeEnd = (_event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') setShowEndPicker(false)
    if (selectedDate) setEndDate(selectedDate)
  }

  const handleCreate = () => {
    if (!name || !startDate || !endDate || !description) {
      alert('Please fill in all fields')
      return
    }
      navigation.navigate('Details', {
      name,
      startDate: formatDate(startDate),
      endDate: formatDate(endDate),
      description,
    })

    // You can replace this with your API call or state update
    alert(`✅ Campaign Created:\n${name} (${formatDate(startDate)} - ${formatDate(endDate)})`)
  }
 

  return (
    //<TamaguiProvider config={config}>
    
    <ScrollView f={1}>
      <YStack f={1} jc="center" ai="center" p="$5" bg="$background">
        <YStack width="100%" maxWidth={520} px="$4" space="$4">
          <Text style={tw`text-2xl font-bold text-center mb-4 text-orange-600`}  fontFamily="$body">
            Create Campaign
          </Text>

          {/* Name Field */}
          <YStack space="$2">
            <Label htmlFor="name" fontSize="$5" fontWeight="600" fontFamily="$body">Name</Label>
            <Input style={tw.style("p-3 rounded-lg w-3/4 bg-white shadow-lg w-70 ")}
              id="name"
              placeholder="Enter campaign name"
              value={name}
              onChangeText={setName}
              size="$4"
              borderWidth={1}
              borderColor="$borderColor"
              focusStyle={{ borderColor: '$blue10' }}
              placeholderTextColor="$color9"
              fontSize="$4"
              fontFamily="$body"
            />
          </YStack>

          {/* Start Date Field */}
          <YStack space="$2">
            <Label htmlFor="startDate" fontSize="$5" fontWeight="600" fontFamily="$body">Start Date</Label>
            <Pressable onPress={() => setShowStartPicker(true)} android_ripple={Platform.OS === 'android' ? { color: '#e3e3e3' } : undefined}>
               <Input style={tw.style("p-3 rounded-lg w-3/4 bg-white shadow-lg w-70 ")}
                id="startDate"
                placeholder="YYYY-MM-DD"
                value={formatDate(startDate)}
                editable={false}
                size="$4"
                borderWidth={1}
                borderColor="$borderColor"
                focusStyle={{ borderColor: '$blue10' }}
                placeholderTextColor="$color9"
                fontSize="$4"
                fontFamily="$body"
              />
            </Pressable>
            <Text color="$color10" fontSize="$3" fontFamily="$body">Tap to select a start date</Text>
            {showStartPicker && (
              <DateTimePicker
                value={startDate ?? new Date()}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={onChangeStart}
              />
            )}
          </YStack>

          {/* End Date Field */}
          <YStack space="$2">
            <Label htmlFor="endDate" fontSize="$5" fontWeight="600" fontFamily="$body">End Date</Label>
            <Pressable onPress={() => setShowEndPicker(true)} android_ripple={Platform.OS === 'android' ? { color: '#e3e3e3' } : undefined}>
              <Input style={tw.style("p-3 rounded-lg w-3/4 bg-white shadow-lg w-70 ")}  
                id="endDate"
                placeholder="YYYY-MM-DD"
                value={formatDate(endDate)}
                editable={false}
                size="$4"
                borderWidth={1}
                borderColor="$borderColor"
                focusStyle={{ borderColor: '$blue10' }}
                placeholderTextColor="$color9"
                fontSize="$4"
                fontFamily="$body"
              />
            </Pressable>
            <Text color="$color10" fontSize="$3" fontFamily="$body">Tap to select an end date</Text>
            {showEndPicker && (
              <DateTimePicker
                value={endDate ?? new Date()}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={onChangeEnd}
              />
            )}
          </YStack>

          {/* Description Field */}
          <YStack space="$2">
            <Label htmlFor="description" fontSize="$5" fontWeight="600" fontFamily="$body">Description</Label>
            <TextArea   style={tw.style("p-3 rounded-lg w-3/4 bg-white shadow-lg w-70 ")}
              id="description"
              placeholder="Enter campaign description"
              value={description}
              onChangeText={setDescription}
              size="$4"
              numberOfLines={4}
              borderWidth={1}
              borderColor="$borderColor"
              focusStyle={{ borderColor: '$blue10' }}
              placeholderTextColor="$color9"
              fontSize="$4"
              fontFamily="$body"
            />
          </YStack>

          {/* Action Buttons */}
          <XStack style={tw`mt-2 `} >
            <Button
            style={tw`bg-blue-500`}
              theme="blue"
              size="$6"
              w="100%"
              onPress={handleCreate}
              fontSize="$5"
              fontWeight="600"
              fontFamily="$body"
            >
              Create
            </Button>
 
              
          </XStack>
        </YStack>
  
      </YStack>
           </ScrollView>
    //</TamaguiProvider>
  )
}
