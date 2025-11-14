import React, { useState } from "react";
import { Alert, FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import tw from "twrnc";

const CardTable = () => {
  const [rows, setRows] = useState([
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" },
  ]);

  const [editingRow, setEditingRow] = useState(null);
  const [newRow, setNewRow] = useState({ name: "", email: "" });

  const handleAdd = () => {
    if (!newRow.name || !newRow.email) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setRows((prev) => [
      ...prev,
      { id: Date.now(), name: newRow.name, email: newRow.email },
    ]);
    setNewRow({ name: "", email: "" });
  };

  const handleEdit = (id) => {
    const row = rows.find((r) => r.id === id);
    setEditingRow(row);
  };

  const handleSave = () => {
    setRows((prev) =>
      prev.map((r) => (r.id === editingRow.id ? editingRow : r))
    );
    setEditingRow(null);
  };

  const handleDelete = (id) => {
    Alert.alert("Delete Row", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => setRows((prev) => prev.filter((r) => r.id !== id)),
      },
    ]);
  };

  const renderRow = ({ item }) => (
    <View style={tw`bg-white p-4 rounded-lg shadow mb-3`}>
      {editingRow?.id === item.id ? (
        <>
          <TextInput
            value={editingRow.name}
            onChangeText={(text) => setEditingRow({ ...editingRow, name: text })}
            placeholder="Name"
            style={tw`border p-2 rounded mb-2`}
          />
          <TextInput
            value={editingRow.email}
            onChangeText={(text) =>
              setEditingRow({ ...editingRow, email: text })
            }
            placeholder="Email"
            style={tw`border p-2 rounded mb-2`}
          />
          <View style={tw`flex-row justify-end`}>
            <TouchableOpacity
              onPress={handleSave}
              style={tw`bg-green-500 px-4 py-2 rounded mr-2`}
            >
              <Text style={tw`text-white`}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setEditingRow(null)}
              style={tw`bg-gray-400 px-4 py-2 rounded`}
            >
              <Text style={tw`text-white`}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <>
          <Text style={tw`text-lg font-semibold`}>{item.name}</Text>
          <Text style={tw`text-gray-600`}>{item.email}</Text>

          <View style={tw`flex-row justify-end mt-3`}>
            <TouchableOpacity
              onPress={() => handleEdit(item.id)}
              style={tw`bg-blue-500 px-3 py-1 rounded mr-2`}
            >
              <Icon name="edit" size={18} color="white" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDelete(item.id)}
              style={tw`bg-red-500 px-3 py-1 rounded mr-2`}
            >
              <Icon name="delete" size={18} color="white" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                Alert.alert("Add Action", `You pressed Add on ${item.name}`)
              }
              style={tw`bg-purple-500 px-3 py-1 rounded`}
            >
              <Icon name="add" size={18} color="white" />
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );

  return (
    <View style={tw`flex-1 bg-gray-100 p-4`}>
      <Text style={tw`text-2xl font-bold mb-4 text-center`}>Campaign</Text>

      {/* Add New Row */}
      <View style={tw`bg-white p-4 rounded-lg shadow mb-4`}>
        <Text style={tw`text-lg font-semibold mb-2`}>Add New Campaign</Text>
        <TextInput
          placeholder="Name"
          value={newRow.name}
          onChangeText={(text) => setNewRow({ ...newRow, name: text })}
          style={tw`border p-2 rounded mb-2`}
        />
        <TextInput
          placeholder="Email"
          value={newRow.email}
          onChangeText={(text) => setNewRow({ ...newRow, email: text })}
          style={tw`border p-2 rounded mb-2`}
        />
        <TouchableOpacity
          onPress={handleAdd}
          style={tw`bg-green-500 p-3 rounded mt-2`}
        >
          <Text style={tw`text-white text-center font-semibold`}>Add Row</Text>
        </TouchableOpacity>
      </View>

      {/* Table Rows */}
      <FlatList
        data={rows}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderRow}
      />
    </View>
  );
};

export default CardTable;
