import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, SafeAreaView, Alert } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../../store/slices/tasksSlice';
import { useRouter } from 'expo-router';

export default function CustomDrawerContent(props) {
  const dispatch = useDispatch();
  const router = useRouter();
  const { selectedFilter } = useSelector(state => state.tasks);

  const handleFilterSelection = (filterName) => {
    dispatch(setFilter(filterName));
    props.navigation.navigate('index');
    props.navigation.closeDrawer();
  };

  const handleLogout = () => {
    // Clear user session/state here if there was an auth slice
    router.replace('/login');
  };

  const handleNewList = () => {
    Alert.alert("New List", "Feature coming soon!");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1b1c21' }}>
      <DrawerContentScrollView {...props} style={styles.container}>
        
        {/* User Profile Area */}
        <View style={styles.profileSection}>
          <Image 
            source={{ uri: 'https://avatars.githubusercontent.com/u/1?v=4' }} 
            style={styles.avatar} 
          />
          <View style={styles.profileTextContainer}>
            <Text style={styles.profileName}>Mohamed Lotfy</Text>
            <Text style={styles.profileEmail}>m.lotfy@taqneen.com</Text>
          </View>
        </View>

        {/* Search Bar Placeholder */}
        <TouchableOpacity style={styles.searchContainer} onPress={() => Alert.alert("Search", "Search feature coming soon!")}>
          <Ionicons name="search" size={18} color="#9aa0a6" />
          <Text style={styles.searchText}>Search</Text>
        </TouchableOpacity>

        {/* Menu Items */}
        <View style={styles.menuGroup}>
          <DrawerItem icon="sunny-outline" label="My Day" active={selectedFilter === 'My Day'} onPress={() => handleFilterSelection('My Day')} />
          <DrawerItem icon="star-outline" label="Important" iconColor="#e25d6b" active={selectedFilter === 'Important'} onPress={() => handleFilterSelection('Important')} />
          <DrawerItem icon="calendar-outline" label="Planned" iconColor="#5cb85c" active={selectedFilter === 'Planned'} onPress={() => handleFilterSelection('Planned')} />
          <DrawerItem icon="person-outline" label="Assigned to me" iconColor="#5bc0de" active={selectedFilter === 'Assigned to me'} onPress={() => handleFilterSelection('Assigned to me')} />
          <DrawerItem icon="flag-outline" label="Flagged email" active={selectedFilter === 'Flagged email'} onPress={() => handleFilterSelection('Flagged email')} />
          <DrawerItem icon="home-outline" label="Tasks" iconColor="#5c6bc0" active={selectedFilter === 'Tasks'} onPress={() => handleFilterSelection('Tasks')} />
        </View>

        <View style={styles.divider} />

        {/* Custom Lists & States */}
        <View style={styles.menuGroup}>
          <DrawerItem icon="checkmark-circle-outline" label="Completed" active={selectedFilter === 'Completed'} onPress={() => handleFilterSelection('Completed')} />
          <DrawerItem icon="time-outline" label="Pending" active={selectedFilter === 'Pending'} onPress={() => handleFilterSelection('Pending')} />
          <DrawerItem icon="list-outline" label="Today" active={selectedFilter === 'Today'} onPress={() => handleFilterSelection('Today')} />
          <DrawerItem icon="list-outline" label="Yesterday" active={selectedFilter === 'Yesterday'} onPress={() => handleFilterSelection('Yesterday')} />
          <DrawerItem icon="list-outline" label="Hello" active={selectedFilter === 'Hello'} onPress={() => handleFilterSelection('Hello')} />
        </View>
        
        <View style={styles.divider} />

        <View style={styles.menuGroup}>
          <DrawerItem icon="log-out-outline" label="Logout" iconColor="#e25d6b" onPress={handleLogout} />
        </View>

      </DrawerContentScrollView>

      {/* Bottom Action */}
      <TouchableOpacity style={styles.newSection} onPress={handleNewList}>
        <Ionicons name="add" size={24} color="#9aa0a6" />
        <Text style={styles.newSectionText}>New List</Text>
        <Ionicons name="duplicate-outline" size={20} color="#9aa0a6" style={{ marginLeft: 'auto' }} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function DrawerItem({ icon, label, count, active, iconColor, onPress }) {
  return (
    <TouchableOpacity style={[styles.drawerItem, active && styles.drawerItemActive]} onPress={onPress}>
      <Ionicons name={icon} size={20} color={iconColor || '#9aa0a6'} style={styles.itemIcon} />
      <Text style={[styles.itemText, active && styles.itemTextActive]}>{label}</Text>
      {count !== undefined && (
        <Text style={styles.itemCount}>{count}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1b1c21',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  profileName: {
    color: '#e8eaed',
    fontSize: 15,
    fontWeight: '600',
  },
  profileEmail: {
    color: '#9aa0a6',
    fontSize: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2b2d33',
    marginHorizontal: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    marginBottom: 16,
  },
  searchText: {
    color: '#9aa0a6',
    marginLeft: 8,
    fontSize: 14,
  },
  menuGroup: {
    paddingVertical: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#2b2d33',
    marginVertical: 8,
    marginHorizontal: 16,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  drawerItemActive: {
    backgroundColor: '#2b2d33',
  },
  itemIcon: {
    marginRight: 16,
  },
  itemText: {
    color: '#e8eaed',
    fontSize: 15,
    flex: 1,
  },
  itemTextActive: {
    fontWeight: 'bold',
  },
  itemCount: {
    color: '#9aa0a6',
    fontSize: 13,
  },
  newSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#2b2d33',
  },
  newSectionText: {
    color: '#e8eaed',
    fontSize: 15,
    marginLeft: 16,
  }
});
