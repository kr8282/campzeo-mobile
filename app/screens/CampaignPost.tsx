import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons'
import DateTimePicker from '@react-native-community/datetimepicker'
import React, { useMemo, useState } from 'react'
import { Platform, Pressable, ScrollView } from 'react-native'
import { Button, Card, Input, Label, Text, TextArea, XStack, YStack } from 'tamagui'
import tw from 'twrnc'

type PlatformKey =
  | 'email'
  | 'sms'
  | 'whatsapp'
  | 'facebook'
  | 'instagram'
  | 'linkedin'
  | 'youtube'
  | 'pinterest'

export default function CampaignPost() {
  const [selected, setSelected] = useState<PlatformKey>('sms')
  const [subject, setSubject] = useState('')
  const [content, setContent] = useState('')
  const [postAt, setPostAt] = useState<Date | null>(null)
  const [showPicker, setShowPicker] = useState(false)

  const platformItems = useMemo(
    () =>
      ([
        { key: 'email', label: 'Email' , icon: <MaterialCommunityIcons name="email-outline" size={15} color="#4285F4" /> },
        { key: 'sms', label: 'SMS', size: 15, color: '#34C759', icon: <MaterialIcons name="sms" size={15} color="#34C759" /> },
        { key: 'whatsapp', label: 'WhatsApp', size: 15, color: '#25D366', icon: <MaterialCommunityIcons 
          name="whatsapp" size={15} color="#25D366" /> },
        { key: 'facebook', label: 'FaceBook', size: 15, color: '#1877F2', icon: <MaterialCommunityIcons 
          name="facebook" size={15} color="#1877F2" /> },
        { key: 'instagram', label: 'Instagram', size: 15, color: '#E4405F', icon: <MaterialCommunityIcons 
          name="instagram" size={15} color="#E4405F" /> },
        { key: 'linkedin', label: 'LinkedIn', size: 15, color: '#0077B5', icon: <MaterialCommunityIcons 
          name="linkedin" size={15} color="#0077B5" /> },
        { key: 'youtube', label: 'Youtube', size: 15, color: '#FF0000', icon: <MaterialCommunityIcons 
          name="youtube" size={15} color="#FF0000" /> },
        { key: 'pinterest', label: 'Pinterest', size: 15, color: '#BD081C', icon: <MaterialCommunityIcons 
          name="pinterest" size={15} color="#BD081C" /> },
      ] as Array<{ key: PlatformKey; label: string; icon: React.ReactNode }>),
    []
  )

  const formatDateTime = (date: Date | null) => {
    if (!date) return ''
    const yyyy = date.getFullYear()
    const mm = String(date.getMonth() + 1).padStart(2, '0')
    const dd = String(date.getDate()).padStart(2, '0')
    const hh = String(date.getHours()).padStart(2, '0')
    const mi = String(date.getMinutes()).padStart(2, '0')
    return `${dd}-${mm}-${yyyy} ${hh}:${mi}`
  }

  const onChangeDate = (_event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') setShowPicker(false)
    if (selectedDate) setPostAt(selectedDate)
  }

  const handleSubmit = () => {
    if (!content.trim()) {
      alert('Please enter post content')
      return
    }
    alert(`Post created for ${selected.toUpperCase()}${subject ? `\nSubject: ${subject}` : ''}`)
  }

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <YStack f={1} pt="$6" space="$4" ai="center" bg="$background">
        <Text style={tw`text-2xl font-bold text-center mt-6 text-orange-600`}>
          Create Campaign Post
        </Text>

        <Card width="100%" maxWidth={920} p="$4" br="$4" elevation="$4" backgroundColor="$background" 
        shadowColor="$red10Light" 
        shadowRadius="$2" shadowOffset={{ width: 0, height: 5 }}>
          <YStack space="$4">
            <Text fontSize="$6" fontWeight="700">Select a Platform</Text>
            <YStack gap="$3">
              <XStack gap="$3" width="100%">
                {platformItems.slice(0, 4).map((p) => (
                  <Button
                    key={p.key}
                    size="$2"
                    flex={1}
                    theme={selected === p.key ? 'blue' : 'alt1'}
                    onPress={() => setSelected(p.key)}
                  >
                    <XStack ai="center" gap="$2">
                      {p.icon}
                      <Text fontSize="$2">{p.label}</Text>
                    </XStack>
                  </Button>
                ))}
              </XStack>
              <XStack gap="$3" width="100%">
                {platformItems.slice(4, 8).map((p) => (
                  <Button
                    key={p.key}
                    size="$2"
                    flex={1}
                    theme={selected === p.key ? 'blue' : 'alt1'}
                    onPress={() => setSelected(p.key)}
                  >
                    <XStack ai="center" gap="$2">
                      {p.icon}
                      <Text fontSize="$2">{p.label}</Text>
                    </XStack>
                  </Button>
                ))}
              </XStack>
            </YStack>

            <YStack gap="$2">
              <Label>Subject</Label>
              <XStack gap="$2">
                <Input
                  f={1}
                  placeholder="Enter subject title  to  generate with AI"
                  value={subject}
                  onChangeText={setSubject}
                  size="$4"
                />
                <Button theme="blue" size="$4" onPress={() => alert('AI subject generation coming soon')}>
                  <MaterialCommunityIcons name="robot" size={18} />
                  <Text ml="$2">AI</Text>
                </Button>
              </XStack>
            </YStack>

            <YStack gap="$2">
              <Text> </Text>
              <TextArea
                placeholder={selected === 'sms' ? 'Enter your SMS content here...' : 'Write your post content...'}
                value={content}
                onChangeText={setContent}
                size="$4"
                numberOfLines={10}
              />
            </YStack>

            <YStack gap="$2">
              <Label fontSize="$3">Post Time</Label>
              <Pressable onPress={() => setShowPicker(true)}>
                <Input
                  placeholder="dd-mm-yyyy hh:mm"
                  value={formatDateTime(postAt)}
                  editable={false}
                  size="$4"
                />
              </Pressable>
              {showPicker && (
                <DateTimePicker
                  value={postAt ?? new Date()}
                  mode="datetime"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={onChangeDate}
                />
              )}
            </YStack>

            <XStack jc="flex-start">
              <Button theme="blue" size="$5" onPress={handleSubmit}>
                Create Campaign Post
              </Button>
            </XStack>
          </YStack>
        </Card>
      </YStack>
    </ScrollView>
  )
}
