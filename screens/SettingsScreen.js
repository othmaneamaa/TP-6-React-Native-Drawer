import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    autoSave: true,
    locationAccess: false,
    biometrics: true,
  });

  const toggleSwitch = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const menuItems = [
    { 
      icon: 'notifications', 
      title: 'Notifications', 
      description: 'Gérer les notifications push',
      type: 'switch',
      key: 'notifications',
    },
    { 
      icon: 'moon', 
      title: 'Mode sombre', 
      description: 'Activer/désactiver le thème sombre',
      type: 'switch',
      key: 'darkMode',
    },
    { 
      icon: 'save', 
      title: 'Sauvegarde automatique', 
      description: 'Sauvegarder automatiquement vos modifications',
      type: 'switch',
      key: 'autoSave',
    },
    { 
      icon: 'location', 
      title: 'Accès à la localisation', 
      description: 'Autoriser l\'accès à votre position',
      type: 'switch',
      key: 'locationAccess',
    },
    { 
      icon: 'finger-print', 
      title: 'Authentification biométrique', 
      description: 'Utiliser l\'empreinte digitale ou le visage',
      type: 'switch',
      key: 'biometrics',
    },
    { 
      icon: 'person', 
      title: 'Compte', 
      description: 'Gérer vos informations de compte',
      type: 'link',
    },
    { 
      icon: 'lock-closed', 
      title: 'Confidentialité', 
      description: 'Paramètres de confidentialité et sécurité',
      type: 'link',
    },
    { 
      icon: 'help-circle', 
      title: 'Aide & Support', 
      description: 'FAQ, contact et assistance',
      type: 'link',
    },
    { 
      icon: 'information-circle', 
      title: 'À propos', 
      description: 'Version 1.0.0 • Build 2024.01',
      type: 'link',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Paramètres</Text>
        <Text style={styles.headerSubtitle}>Personnalisez votre expérience</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Préférences</Text>
        {menuItems.slice(0, 5).map((item, index) => (
          <View key={index} style={styles.settingItem}>
            <View style={styles.settingIconContainer}>
              <Ionicons name={item.icon} size={24} color="#2196F3" />
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>{item.title}</Text>
              <Text style={styles.settingDescription}>{item.description}</Text>
            </View>
            <Switch
              value={settings[item.key]}
              onValueChange={() => toggleSwitch(item.key)}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={settings[item.key] ? '#2196F3' : '#f4f3f4'}
            />
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Compte et confidentialité</Text>
        {menuItems.slice(5, 7).map((item, index) => (
          <TouchableOpacity key={index} style={styles.settingItem}>
            <View style={styles.settingIconContainer}>
              <Ionicons name={item.icon} size={24} color="#4CAF50" />
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>{item.title}</Text>
              <Text style={styles.settingDescription}>{item.description}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>À propos</Text>
        {menuItems.slice(7).map((item, index) => (
          <TouchableOpacity key={index} style={styles.settingItem}>
            <View style={styles.settingIconContainer}>
              <Ionicons name={item.icon} size={24} color="#FF9800" />
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>{item.title}</Text>
              <Text style={styles.settingDescription}>{item.description}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.statsCard}>
        <View style={styles.statBox}>
          <Ionicons name="cloud" size={30} color="#2196F3" />
          <View style={styles.statTextContainer}>
            <Text style={styles.statValue}>2.4 GB</Text>
            <Text style={styles.statLabel}>Stockage utilisé</Text>
          </View>
        </View>
        <View style={styles.statBox}>
          <Ionicons name="phone-portrait" size={30} color="#4CAF50" />
          <View style={styles.statTextContainer}>
            <Text style={styles.statValue}>v1.0.0</Text>
            <Text style={styles.statLabel}>Version app</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutButton}>
        <Ionicons name="log-out" size={20} color="#fff" />
        <Text style={styles.logoutButtonText}>Déconnexion</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#2196F3',
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  section: {
    backgroundColor: '#fff',
    margin: 20,
    marginBottom: 15,
    borderRadius: 15,
    padding: 15,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f8f8',
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F8FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3,
  },
  settingDescription: {
    fontSize: 13,
    color: '#666',
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 15,
    padding: 20,
    elevation: 2,
    justifyContent: 'space-between',
  },
  statBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  statTextContainer: {
    gap: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B6B',
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 16,
    borderRadius: 10,
    gap: 10,
    elevation: 3,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});