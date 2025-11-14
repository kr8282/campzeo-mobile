import React from 'react'
import { Popover, Button, YStack, Text } from 'tamagui'
import { MoreVertical, Edit3, Trash2, Share2 } from '@tamagui/lucide-icons'

export default function QuickAction() {
  return (
    <YStack f={1} jc="center" ai="center">
      <Popover placement="top-end" allowFlip>
        <Popover.Trigger asChild>
          <Button
            icon={MoreVertical}
            circular
            size="$5"
            theme="blue"
            shadowColor="rgba(0,0,0,0.25)"
            shadowOffset={{ width: 0, height: 2 }}
            shadowOpacity={0.3}
            shadowRadius={4}
          />
        </Popover.Trigger>

        <Popover.Content
          borderWidth={1}
          borderColor="$borderColor"
          enterStyle={{ opacity: 0, scale: 0.9 }}
          exitStyle={{ opacity: 0, scale: 0.9 }}
          elevate
          animation="quick"
          backgroundColor="$background"
          padding="$2"
          br="$4"
          w={160}
        >
          <YStack space="$2">
            <QuickActionItem icon={Edit3} label="Edit" onPress={() => alert('Edit pressed')} />
            <QuickActionItem icon={Share2} label="Share" onPress={() => alert('Share pressed')} />
            <QuickActionItem icon={Trash2} label="Delete" onPress={() => alert('Delete pressed')} />
          </YStack>
        </Popover.Content>
      </Popover>
    </YStack>
  )
}

function QuickActionItem({ icon: Icon, label, onPress }) {
  return (
    <Button
      size="$3"
      icon={Icon}
      onPress={onPress}
      chromeless
      justifyContent="flex-start"
      hoverStyle={{ backgroundColor: '$gray3' }}
    >
      <Text>{label}</Text>
    </Button>
  )
}
