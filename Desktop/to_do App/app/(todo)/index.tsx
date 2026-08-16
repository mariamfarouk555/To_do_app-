import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import { useSelector } from 'react-redux';
import TaskCard from '@/src/components/todo/TaskCard';
import AddTaskInput from '@/src/components/todo/AddTaskInput';
import { Ionicons } from '@expo/vector-icons';
import { DrawerToggleButton } from '@react-navigation/drawer';

export default function TodoHomeScreen() {
  const { items, selectedFilter } = useSelector((state) => state.tasks);

  const filteredItems = items.filter(task => {
    if (selectedFilter === 'Tasks') return true;
    if (selectedFilter === 'Important') return task.isImportant;
    if (selectedFilter === 'Completed') return task.completed;
    if (selectedFilter === 'Pending') return !task.completed;
    return task.category === selectedFilter;
  });

  const renderContent = () => {
    if (filteredItems.length === 0) {
      return (
        <View style={styles.centerContainer}>
          <Ionicons name="checkmark-done-circle-outline" size={64} color="#3b3d45" />
          <Text style={styles.emptyText}>You're all caught up!</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <TaskCard task={item} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <DrawerToggleButton tintColor="#8a9fe6" />
          <Text style={styles.headerTitle}>{selectedFilter}</Text>
        </View>
        <View style={styles.headerRight}>
          {/* Functional elements only */}
        </View>
      </View>

      {renderContent()}

      <AddTaskInput />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8a9fe6',
    marginLeft: 4,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#9aa0a6',
    fontSize: 16,
    marginTop: 16,
  }
});
