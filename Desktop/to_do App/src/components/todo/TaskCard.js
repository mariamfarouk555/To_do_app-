import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch } from 'react-redux';
import { toggleTask, deleteTask, updateTask } from '../../store/slices/tasksSlice';

export default function TaskCard({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  const handleToggleImportant = () => {
    dispatch(updateTask({ id: task.id, updates: { isImportant: !task.isImportant } }));
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Task",
      "Are you sure you want to delete this task?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive",
          onPress: () => dispatch(deleteTask(task.id))
        }
      ]
    );
  };

  const handleSaveEdit = () => {
    if (editTitle.trim() && editTitle !== task.title) {
      dispatch(updateTask({ id: task.id, updates: { title: editTitle } }));
    } else {
      setEditTitle(task.title); // Reset to original if empty
    }
    setIsEditing(false);
  };

  return (
    <View style={styles.card}>
      <TouchableOpacity style={styles.checkButton} onPress={handleToggle}>
        {task.completed ? (
          <Ionicons name="checkmark-circle" size={24} color="#8a9fe6" />
        ) : (
          <Ionicons name="ellipse-outline" size={24} color="#797e86" />
        )}
      </TouchableOpacity>
      
      <View style={styles.content}>
        {isEditing ? (
          <TextInput
            style={styles.editInput}
            value={editTitle}
            onChangeText={setEditTitle}
            onBlur={handleSaveEdit}
            onSubmitEditing={handleSaveEdit}
            autoFocus
            returnKeyType="done"
          />
        ) : (
          <Text 
            style={[styles.title, task.completed && styles.titleCompleted]}
            onPress={() => setIsEditing(true)}
          >
            {task.title}
          </Text>
        )}
      </View>

      <TouchableOpacity style={styles.iconButton} onPress={handleToggleImportant}>
        <Ionicons name={task.isImportant ? "star" : "star-outline"} size={20} color={task.isImportant ? "#8a9fe6" : "#797e86"} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconButton} onPress={() => setIsEditing(!isEditing)}>
        <Ionicons name="pencil-outline" size={20} color="#8a9fe6" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconButton} onPress={handleDelete}>
        <Ionicons name="trash-outline" size={20} color="#e25d6b" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1b1c21',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 4,
  },
  checkButton: {
    marginRight: 12,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: '#e8eaed',
    fontSize: 15,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#797e86',
  },
  editInput: {
    color: '#e8eaed',
    fontSize: 15,
    padding: 0,
    margin: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#8a9fe6',
  },
  iconButton: {
    padding: 8,
    marginLeft: 4,
  }
});
