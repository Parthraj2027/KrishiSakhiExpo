import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Modal,
    RefreshControl,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import AppText from '../../components/ui/Text';
import { LANGUAGES } from '../../constants/Languages';

interface Task {
  id: string;
  title: string;
  description?: string;
  category: 'planting' | 'irrigation' | 'fertilizing' | 'harvesting' | 'pest_control' | 'maintenance';
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed';
  dueDate?: string;
  createdAt: string;
  completedAt?: string;
  location?: string;
  reminderSet?: boolean;
}

export default function TasksScreen() {
  const [currentLanguage, setCurrentLanguage] = useState<keyof typeof LANGUAGES>('en');
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Prepare soil for wheat planting',
      description: 'Till the soil and add organic compost',
      category: 'planting',
      priority: 'high',
      status: 'pending',
      dueDate: '2024-01-15',
      createdAt: '2024-01-10',
      location: 'Field A',
      reminderSet: true,
    },
    {
      id: '2',
      title: 'Install drip irrigation system',
      description: 'Set up drip irrigation for efficient water usage',
      category: 'irrigation',
      priority: 'medium',
      status: 'in_progress',
      createdAt: '2024-01-08',
      location: 'Field B',
    },
    {
      id: '3',
      title: 'Apply organic fertilizer',
      description: 'Apply compost and organic nutrients to crops',
      category: 'fertilizing',
      priority: 'medium',
      status: 'completed',
      createdAt: '2024-01-05',
      completedAt: '2024-01-07',
      location: 'Field C',
    },
    {
      id: '4',
      title: 'Check irrigation pipes',
      description: 'Inspect all irrigation pipes for leaks',
      category: 'maintenance',
      priority: 'low',
      status: 'pending',
      createdAt: '2024-01-12',
      location: 'All Fields',
    },
    {
      id: '5',
      title: 'Spray pest control',
      description: 'Apply organic pesticide to prevent insect damage',
      category: 'pest_control',
      priority: 'high',
      status: 'pending',
      dueDate: '2024-01-20',
      createdAt: '2024-01-11',
      location: 'Field D',
      reminderSet: true,
    },
  ]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>(tasks);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    category: 'planting' as Task['category'],
    priority: 'medium' as Task['priority'],
    dueDate: '',
    location: '',
    reminderSet: false,
  });

  const t = LANGUAGES.en;

  useEffect(() => {
    filterTasks();
  }, [selectedCategory, selectedStatus, tasks]);

  const filterTasks = () => {
    let filtered = tasks;
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(task => task.category === selectedCategory);
    }
    
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(task => task.status === selectedStatus);
    }
    
    setFilteredTasks(filtered);
  };

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const handleAddTask = () => {
    if (!newTask.title.trim()) {
      Alert.alert('Error', 'Please enter a task title');
      return;
    }

    const task: Task = {
      id: Date.now().toString(),
      title: newTask.title,
      description: newTask.description || undefined,
      category: newTask.category,
      priority: newTask.priority,
      status: 'pending',
      dueDate: newTask.dueDate || undefined,
      createdAt: new Date().toISOString(),
      location: newTask.location || undefined,
      reminderSet: newTask.reminderSet,
    };

    setTasks(prev => [task, ...prev]);
    setNewTask({
      title: '',
      description: '',
      category: 'planting',
      priority: 'medium',
      dueDate: '',
      location: '',
      reminderSet: false,
    });
    setShowAddModal(false);
    Alert.alert('Success', 'Task added successfully!');
  };

  const handleStatusChange = (taskId: string, newStatus: Task['status']) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { 
            ...task, 
            status: newStatus,
            completedAt: newStatus === 'completed' ? new Date().toISOString() : undefined
          }
        : task
    ));
  };

  const handleDeleteTask = (taskId: string) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setTasks(prev => prev.filter(task => task.id !== taskId));
          },
        },
      ]
    );
  };

  const getStatusColor = (status: Task['status']): string => {
    switch (status) {
      case 'pending':
        return '#FF9800';
      case 'in_progress':
        return '#2196F3';
      case 'completed':
        return '#4CAF50';
      default:
        return '#757575';
    }
  };

  const getPriorityColor = (priority: Task['priority']): string => {
    switch (priority) {
      case 'high':
        return '#FF4444';
      case 'medium':
        return '#FF9800';
      case 'low':
        return '#4CAF50';
      default:
        return '#757575';
    }
  };

  const getCategoryIcon = (category: Task['category']): string => {
    switch (category) {
      case 'planting':
        return 'leaf-outline';
      case 'irrigation':
        return 'water-outline';
      case 'fertilizing':
        return 'nutrition-outline';
      case 'harvesting':
        return 'basket-outline';
      case 'pest_control':
        return 'bug-outline';
      case 'maintenance':
        return 'build-outline';
      default:
        return 'checkmark-circle-outline';
    }
  };

  const getNextStatus = (currentStatus: Task['status']): Task['status'] | null => {
    switch (currentStatus) {
      case 'pending':
        return 'in_progress';
      case 'in_progress':
        return 'completed';
      case 'completed':
        return null;
      default:
        return null;
    }
  };

  const TaskItem = ({ task }: { task: Task }) => (
    <Card style={styles.taskCard} shadow>
      <View style={styles.taskHeader}>
        <View style={styles.taskTitleRow}>
          <View style={styles.taskIconContainer}>
            <Ionicons
              name={getCategoryIcon(task.category) as any}
              size={20}
              color="#4CAF50"
            />
          </View>
          <View style={styles.taskInfo}>
            <AppText variant="body1" weight="semibold" style={styles.taskTitle}>
              {task.title}
            </AppText>
            <View style={styles.taskMeta}>
              <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(task.priority) }]}>
                <AppText variant="caption" color="primary" style={{ color: 'white', fontSize: 10 }}>
                  {task.priority.toUpperCase()}
                </AppText>
              </View>
              <AppText variant="caption" color="textSecondary" style={styles.categoryText}>
                {task.category.replace('_', ' ').toUpperCase()}
              </AppText>
            </View>
          </View>
        </View>
        <View style={styles.taskActions}>
          <TouchableOpacity
            style={[styles.statusButton, { backgroundColor: getStatusColor(task.status) }]}
            onPress={() => {
              const nextStatus = getNextStatus(task.status);
              if (nextStatus) {
                handleStatusChange(task.id, nextStatus);
              }
            }}
            disabled={task.status === 'completed'}
          >
            <AppText variant="caption" style={{ color: 'white', fontSize: 10 }}>
              {task.status.replace('_', ' ').toUpperCase()}
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => handleDeleteTask(task.id)}
          >
            <Ionicons name="trash-outline" size={16} color="#FF4444" />
          </TouchableOpacity>
        </View>
      </View>

      {task.description && (
        <AppText variant="body2" color="textSecondary" style={styles.taskDescription}>
          {task.description}
        </AppText>
      )}

      <View style={styles.taskFooter}>
        {task.location && (
          <View style={styles.locationContainer}>
            <Ionicons name="location-outline" size={14} color="#666" />
            <AppText variant="caption" color="textSecondary" style={styles.locationText}>
              {task.location}
            </AppText>
          </View>
        )}
        
        {task.dueDate && (
          <View style={styles.dueDateContainer}>
            <Ionicons name="time-outline" size={14} color="#FF9800" />
            <AppText variant="caption" color="warning" style={styles.dueDateText}>
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </AppText>
          </View>
        )}

        {task.reminderSet && (
          <View style={styles.reminderContainer}>
            <Ionicons name="notifications-outline" size={14} color="#4CAF50" />
            <AppText variant="caption" color="success" style={styles.reminderText}>
              Reminder Set
            </AppText>
          </View>
        )}
      </View>

      <AppText variant="caption" color="textSecondary" style={styles.createdAt}>
        Created: {new Date(task.createdAt).toLocaleDateString()}
      </AppText>
    </Card>
  );

  const FilterButton = ({ value, label, isActive, onPress }: {
    value: string;
    label: string;
    isActive: boolean;
    onPress: () => void;
  }) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        isActive && styles.filterButtonActive,
      ]}
      onPress={onPress}
    >
      <AppText
        variant="caption"
        weight="medium"
        style={{
          ...styles.filterButtonText,
          ...(isActive ? styles.filterButtonTextActive : {}),
        }}
      >
        {label}
      </AppText>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <AppText variant="h2" weight="bold" color="text">
          Farm Tasks
        </AppText>
        <AppText variant="body2" color="textSecondary">
          Manage your daily farming activities
        </AppText>
      </View>

      {/* Category Filters */}
      <View style={styles.filterSection}>
        <AppText variant="body2" weight="medium" style={styles.filterLabel}>
          Category:
        </AppText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          <FilterButton 
            value="all" 
            label="All" 
            isActive={selectedCategory === 'all'} 
            onPress={() => setSelectedCategory('all')} 
          />
          <FilterButton 
            value="planting" 
            label="Planting" 
            isActive={selectedCategory === 'planting'} 
            onPress={() => setSelectedCategory('planting')} 
          />
          <FilterButton 
            value="irrigation" 
            label="Irrigation" 
            isActive={selectedCategory === 'irrigation'} 
            onPress={() => setSelectedCategory('irrigation')} 
          />
          <FilterButton 
            value="fertilizing" 
            label="Fertilizing" 
            isActive={selectedCategory === 'fertilizing'} 
            onPress={() => setSelectedCategory('fertilizing')} 
          />
          <FilterButton 
            value="harvesting" 
            label="Harvesting" 
            isActive={selectedCategory === 'harvesting'} 
            onPress={() => setSelectedCategory('harvesting')} 
          />
          <FilterButton 
            value="pest_control" 
            label="Pest Control" 
            isActive={selectedCategory === 'pest_control'} 
            onPress={() => setSelectedCategory('pest_control')} 
          />
          <FilterButton 
            value="maintenance" 
            label="Maintenance" 
            isActive={selectedCategory === 'maintenance'} 
            onPress={() => setSelectedCategory('maintenance')} 
          />
        </ScrollView>
      </View>

      {/* Status Filters */}
      <View style={styles.filterSection}>
        <AppText variant="body2" weight="medium" style={styles.filterLabel}>
          Status:
        </AppText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          <FilterButton 
            value="all" 
            label="All" 
            isActive={selectedStatus === 'all'} 
            onPress={() => setSelectedStatus('all')} 
          />
          <FilterButton 
            value="pending" 
            label="Pending" 
            isActive={selectedStatus === 'pending'} 
            onPress={() => setSelectedStatus('pending')} 
          />
          <FilterButton 
            value="in_progress" 
            label="In Progress" 
            isActive={selectedStatus === 'in_progress'} 
            onPress={() => setSelectedStatus('in_progress')} 
          />
          <FilterButton 
            value="completed" 
            label="Completed" 
            isActive={selectedStatus === 'completed'} 
            onPress={() => setSelectedStatus('completed')} 
          />
        </ScrollView>
      </View>

      {/* Tasks List */}
      <ScrollView
        style={styles.tasksList}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))
        ) : (
          <Card style={styles.emptyState} shadow>
            <View style={styles.emptyStateContent}>
              <Ionicons name="checkmark-done-circle-outline" size={64} color="#CCC" />
              <AppText variant="h4" weight="medium" style={styles.emptyStateText}>
                No tasks found
              </AppText>
              <AppText variant="body2" color="textSecondary" style={styles.emptyStateSubtext}>
                {selectedCategory !== 'all' || selectedStatus !== 'all'
                  ? 'Try adjusting your filters or create a new task'
                  : 'Create your first task to get started'}
              </AppText>
            </View>
          </Card>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowAddModal(true)}
      >
        <Ionicons name="add" size={24} color="white" />
      </TouchableOpacity>

      {/* Add Task Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAddModal(false)}>
              <AppText variant="body1" color="error">Cancel</AppText>
            </TouchableOpacity>
            <AppText variant="h4" weight="semibold">Add New Task</AppText>
            <TouchableOpacity onPress={handleAddTask}>
              <AppText variant="body1" color="success">Save</AppText>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <AppText variant="body2" weight="medium" style={styles.inputLabel}>
                Task Title *
              </AppText>
              <Input
                value={newTask.title}
                onChangeText={(text) => setNewTask(prev => ({ ...prev, title: text }))}
                placeholder="Enter task title"
                style={styles.textInput}
              />
            </View>

            <View style={styles.inputGroup}>
              <AppText variant="body2" weight="medium" style={styles.inputLabel}>
                Description
              </AppText>
              <TextInput
                style={[styles.textInput, styles.textArea]}
                value={newTask.description}
                onChangeText={(text) => setNewTask(prev => ({ ...prev, description: text }))}
                placeholder="Enter task description"
                multiline={true}
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.inputGroup}>
              <AppText variant="body2" weight="medium" style={styles.inputLabel}>
                Category
              </AppText>
              <View style={styles.pickerContainer}>
                {(['planting', 'irrigation', 'fertilizing', 'harvesting', 'pest_control', 'maintenance'] as Task['category'][]).map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.pickerOption,
                      newTask.category === category && styles.pickerOptionSelected
                    ]}
                    onPress={() => setNewTask(prev => ({ ...prev, category }))}
                  >
                    <Ionicons
                      name={getCategoryIcon(category) as any}
                      size={20}
                      color={newTask.category === category ? '#4CAF50' : '#666'}
                    />
                    <AppText
                      variant="body2"
                      color={newTask.category === category ? 'success' : 'textSecondary'}
                      style={styles.pickerOptionText}
                    >
                      {category.replace('_', ' ').toUpperCase()}
                    </AppText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <AppText variant="body2" weight="medium" style={styles.inputLabel}>
                Priority
              </AppText>
              <View style={styles.priorityContainer}>
                {(['low', 'medium', 'high'] as Task['priority'][]).map((priority) => (
                  <TouchableOpacity
                    key={priority}
                    style={[
                      styles.priorityOption,
                      { borderColor: getPriorityColor(priority) },
                      newTask.priority === priority && { backgroundColor: getPriorityColor(priority) }
                    ]}
                    onPress={() => setNewTask(prev => ({ ...prev, priority }))}
                  >
                    <AppText
                      variant="body2"
                      weight="medium"
                      style={{
                        color: newTask.priority === priority ? 'white' : getPriorityColor(priority)
                      }}
                    >
                      {priority.toUpperCase()}
                    </AppText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <AppText variant="body2" weight="medium" style={styles.inputLabel}>
                Location
              </AppText>
              <Input
                value={newTask.location}
                onChangeText={(text) => setNewTask(prev => ({ ...prev, location: text }))}
                placeholder="e.g., Field A, Greenhouse 1"
                leftIcon="location-outline"
                style={styles.textInput}
              />
            </View>

            <View style={styles.inputGroup}>
              <AppText variant="body2" weight="medium" style={styles.inputLabel}>
                Due Date (Optional)
              </AppText>
              <Input
                value={newTask.dueDate}
                onChangeText={(text) => setNewTask(prev => ({ ...prev, dueDate: text }))}
                placeholder="YYYY-MM-DD"
                leftIcon="calendar-outline"
                style={styles.textInput}
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    paddingBottom: 16,
  },
  filterSection: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  filterLabel: {
    marginBottom: 8,
  },
  filterScroll: {
    marginBottom: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  filterButtonActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  filterButtonText: {
    fontSize: 12,
  },
  filterButtonTextActive: {
    color: 'white',
  },
  tasksList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  taskCard: {
    padding: 16,
    marginBottom: 12,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  taskTitleRow: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'flex-start',
  },
  taskIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e8f5e8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    marginBottom: 4,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  priorityBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  categoryText: {
    fontSize: 10,
  },
  taskActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  deleteButton: {
    padding: 4,
  },
  taskDescription: {
    marginBottom: 12,
    lineHeight: 20,
  },
  taskFooter: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 12,
  },
  dueDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dueDateText: {
    fontSize: 12,
  },
  reminderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reminderText: {
    fontSize: 12,
  },
  createdAt: {
    fontSize: 11,
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyStateContent: {
    alignItems: 'center',
  },
  emptyStateText: {
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    textAlign: 'center',
    lineHeight: 20,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: 'white',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  pickerContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pickerOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    gap: 6,
  },
  pickerOptionSelected: {
    borderColor: '#4CAF50',
    backgroundColor: '#e8f5e8',
  },
  pickerOptionText: {
    fontSize: 12,
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityOption: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
  },
});