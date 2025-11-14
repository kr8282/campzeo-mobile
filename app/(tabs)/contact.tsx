import * as Print from "expo-print";
import React, { useMemo, useState } from "react";
import { Alert, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import tw from "twrnc";

export default function Contact() {
    const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      Alert.alert('Please fill all fields.');
      return;
    }
    Alert.alert('Success', 'Your message has been sent!');
    setForm({ name: '', email: '', message: '' });
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);

  const items = useMemo(() => Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`), []);
  const totalPages = Math.ceil(items.length / pageSize);
  const pageItems = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [currentPage, pageSize, items]);
 

  async function onPrintAllPages() {
    try {
      const chunks: string[] = [];
      for (let page = 1; page <= totalPages; page++) {
        const start = (page - 1) * pageSize;
        const slice = items.slice(start, start + pageSize);
        chunks.push(`
          <section class="page">
            <h2 style="margin:0 0 12px;">Paginated Items - Page ${page}/${totalPages}</h2>
            <ul>
              ${slice.map((it) => `<li>${it}</li>`).join("")}
            </ul>
          </section>
        `);
      }

      const html = `
        <html>
          <head>
            <meta name="viewport" content="initial-scale=1, width=device-width" />
            <style>
              @page { margin: 24px; }
              body { font-family: -apple-system, Segoe UI, Roboto, Arial, sans-serif; }
              .page { page-break-after: always; }
              .page:last-child { page-break-after: auto; }
              .meta { margin-bottom: 16px; }
              .meta div { margin: 4px 0; }
            </style>
          </head>
          <body>
            <h1>Contact Details</h1>
            <div class="meta">
              <div><strong>Name:</strong> ${escapeHtml(name || "-")}</div>
              <div><strong>Email:</strong> ${escapeHtml(email || "-")}</div>
              <div><strong>Message:</strong> ${escapeHtml(message || "-")}</div>
            </div>
            ${chunks.join("")}
          </body>
        </html>`;

      await Print.printAsync({ html });
    } catch (e: any) {
      Alert.alert("Print error", e?.message || String(e));
    }
  }

  async function onPrintCurrentPage() {
    try {
      const html = `
        <html>
          <head>
            <meta name="viewport" content="initial-scale=1, width=device-width" />
            <style>
              @page { margin: 24px; }
              body { font-family: -apple-system, Segoe UI, Roboto, Arial, sans-serif; }
            </style>
          </head>
          <body>
            <h1>Contact Details</h1>
            <div><strong>Name:</strong> ${escapeHtml(name || "-")}</div>
            <div><strong>Email:</strong> ${escapeHtml(email || "-")}</div>
            <div style="margin: 8px 0 16px;"><strong>Message:</strong> ${escapeHtml(message || "-")}</div>
            <h2>Items - Page ${currentPage}/${totalPages}</h2>
            <ul>
              ${pageItems.map((it) => `<li>${it}</li>`).join("")}
            </ul>
          </body>
        </html>`;
      await Print.printAsync({ html });
    } catch (e: any) {
      Alert.alert("Print error", e?.message || String(e));
    }
  }

  return (
     <ScrollView contentContainerStyle={tw`flex-grow justify-center bg-gray-100 p-6`}>
      <View style={tw`bg-white rounded-xl shadow-md p-6`}>
        <Text style={tw`text-2xl font-bold text-gray-800 mb-4 text-center`}>
          Contact Us
        </Text>

        {/* Name */}
        <Text style={tw`text-gray-700 mb-1`}>Full Name</Text>
        <TextInput
          style={tw`border border-gray-300 rounded-lg p-3 mb-4 text-gray-800`}
          placeholder="Enter your full name"
          placeholderTextColor="#9CA3AF"
          value={form.name}
          onChangeText={(text) => handleChange('name', text)}
        />

        {/* Email */}
        <Text style={tw`text-gray-700 mb-1`}>Email Address</Text>
        <TextInput
          style={tw`border border-gray-300 rounded-lg p-3 mb-4 text-gray-800`}
          placeholder="you@example.com"
          placeholderTextColor="#9CA3AF"
          keyboardType="email-address"
          value={form.email}
          onChangeText={(text) => handleChange('email', text)}
        />

        {/* Message */}
        <Text style={tw`text-gray-700 mb-1`}>Message</Text>
        <TextInput
          style={tw`border border-gray-300 rounded-lg p-3 mb-4 h-32 text-gray-800`}
          placeholder="Type your message..."
          placeholderTextColor="#9CA3AF"
          multiline
          numberOfLines={5}
          value={form.message}
          onChangeText={(text) => handleChange('message', text)}
        />

        {/* Button */}
        <TouchableOpacity
          onPress={handleSubmit}
          style={tw`bg-blue-600 rounded-lg py-3`}
          activeOpacity={0.8}
        >
          <Text style={tw`text-white text-center text-lg font-semibold`}>
            Send Message
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

