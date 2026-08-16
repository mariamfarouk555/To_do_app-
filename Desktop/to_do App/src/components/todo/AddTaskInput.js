import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { addTask } from '../../store/slices/tasksSlice';

export default function AddTaskInput() {
  const [text, setText] = useState('');
  const dispatch = useDispatch();
  const { selectedFilter } = useSelector(state => state.tasks);

  const handleSubmit = () => {
    if (!text.trim()) return;
    
    let category = 'Tasks';
    const nonCategoryFilters = ['Tasks', 'Important', 'Completed', 'Pending'];
    if (!nonCategoryFilters.includes(selectedFilter)) {
      category = selectedFilter;
    }

    dispatch(addTask({
      id: Date.now().toString(),
      title: text.trim(),
      completed: false,
      isImportant: selectedFilter === 'Important',
      category: category,
    }));
    setText('');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleSubmit} style={styles.iconButton}>
        <Ionicons name="add" size={24} color="#8a9fe6" />
      </TouchableOpacity>
      <TextInput
        style={styles.input}
        placeholder="Add a Task"
        placeholderTextColor="#8a9fe6"
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleSubmit}
        returnKeyType="done"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1b1c21',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  iconButton: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#e8eaed',
    fontSize: 16,
  }
});
