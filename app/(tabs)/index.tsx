import React, { useState } from 'react'
import { Text, View, StyleSheet } from 'react-native'
import { Calendar } from 'react-native-calendars'

export default function CalendarScreen() {
  // Pre-marked (example) events
  const initialMarkedDates = {
    '2025-11-10': { marked: true, dotColor: '#FF8C42' },
    '2025-11-12': { marked: true, dotColor: '#4A90E2' },
    '2025-11-14': { marked: true, dotColor: '#00C896' },
  }

  const [markedDates, setMarkedDates] = useState(initialMarkedDates)
  const [selectedDate, setSelectedDate] = useState('')

  const handleDayPress = (day) => {
    const dateString = day.dateString

    // Update marked dates to highlight the selected one
    const updatedMarks = {
      ...initialMarkedDates, // keep original marks
      [dateString]: {
        ...(initialMarkedDates[dateString] || {}),
        selected: true,
        selectedColor: '#FF8C42',
        selectedTextColor: '#fff',
      },
    }

    setSelectedDate(dateString)
    setMarkedDates(updatedMarks)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>📅 Schedule</Text>

      <View style={styles.calendarWrapper}>
        <Calendar
          onDayPress={handleDayPress}
          markedDates={markedDates}
          theme={{
            backgroundColor: '#fff',
            calendarBackground: '#fff',
            textSectionTitleColor: '#B6B6B6',
            selectedDayBackgroundColor: '#FF8C42',
            selectedDayTextColor: '#ffffff',
            todayTextColor: '#FF8C42',
            dayTextColor: '#2d4150',
            textDisabledColor: '#d9e1e8',
            monthTextColor: '#333333',
            textMonthFontWeight: 'bold',
            textMonthFontSize: 20,
            textDayFontSize: 16,
            arrowColor: '#FF8C42',
          }}
          style={styles.calendar}
        />
      </View>

      <View style={styles.dateInfo}>
        {selectedDate ? (
          <Text style={styles.selectedDateText}>Selected Date: {selectedDate}</Text>
        ) : (
          <Text style={styles.selectPrompt}>Tap a date to select</Text>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    
    flex: 1,
    backgroundColor: '#f7f7f7',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#333',
    marginBottom: 20,
    alignSelf: 'center',
  },
  calendarWrapper: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 10,
    shadowColor: '#272520ff',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  calendar: {
    borderRadius: 16,
  },
  dateInfo: {
    marginTop: 30,
    alignItems: 'center',
  },
  selectedDateText: {
    fontSize: 16,
    color: '#FF8C42',
    fontWeight: '600',
  },
  selectPrompt: {
    fontSize: 16,
    color: '#777',
  },
})
