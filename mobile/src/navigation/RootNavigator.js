import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import {
  AiAnalysisScreen,
  AlternativesScreen,
  ChatbotScreen,
  ComparisonScreen,
  DashboardScreen,
  FavoritesScreen,
  ForgotPasswordScreen,
  HistoryScreen,
  LoginScreen,
  NutritionalAnalysisScreen,
  ProductDetailScreen,
  ProfileSettingsScreen,
  RegisterScreen,
  ScannerScreen,
  SplashScreen,
} from '../screens';
import { colors, shadows } from '../theme';

const AuthStack = createNativeStackNavigator();
const MainStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
  },
};

const sharedHeaderOptions = {
  headerStyle: { backgroundColor: colors.surface },
  headerTintColor: colors.text,
  headerTitleStyle: { fontWeight: '700', fontSize: 17 },
  headerShadowVisible: false,
  headerBackButtonDisplayMode: 'minimal',
};

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={sharedHeaderOptions}>
      <AuthStack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <AuthStack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ title: 'Inscription' }}
      />
      <AuthStack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
        options={{ title: 'Mot de passe oublié' }}
      />
    </AuthStack.Navigator>
  );
}

function MainTabs() {
  const { needsPreferencesSetup } = useAuth();
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, Platform.OS === 'android' ? 8 : 10);

  return (
    <Tab.Navigator
      // Figure 3: first login redirects straight to Profile/Preferences before Dashboard.
      initialRouteName={needsPreferencesSetup ? 'ProfileSettings' : 'Dashboard'}
      screenOptions={({ route }) => ({
        ...sharedHeaderOptions,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginBottom: 2 },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 58 + bottomInset,
          paddingTop: 6,
          paddingBottom: bottomInset,
        },
        tabBarIcon: ({ color, size, focused }) => {
          if (route.name === 'Scanner') {
            return (
              <View style={[styles.scanTabButton, shadows.floating]}>
                <Ionicons name="barcode-outline" size={24} color={colors.textInverse} />
              </View>
            );
          }

          let iconName = 'home-outline';
          if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'History') iconName = focused ? 'time' : 'time-outline';
          else if (route.name === 'Chatbot') {
            iconName = focused ? 'chatbubble-ellipses' : 'chatbubble-ellipses-outline';
          } else if (route.name === 'ProfileSettings') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ title: 'Accueil', headerShown: false }}
      />
      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{ title: 'Historique' }}
      />
      <Tab.Screen
        name="Scanner"
        component={ScannerScreen}
        options={{ title: 'Scanner', tabBarLabel: 'Scanner' }}
      />
      <Tab.Screen
        name="Chatbot"
        component={ChatbotScreen}
        options={{ title: 'Assistant IA' }}
      />
      <Tab.Screen
        name="ProfileSettings"
        component={ProfileSettingsScreen}
        options={{ title: 'Profil' }}
      />
    </Tab.Navigator>
  );
}

function MainNavigator() {
  return (
    <MainStack.Navigator screenOptions={sharedHeaderOptions}>
      <MainStack.Screen
        name="MainTabs"
        component={MainTabs}
        options={{ headerShown: false }}
      />
      <MainStack.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ title: 'Favoris' }}
      />
      <MainStack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: 'Fiche produit' }}
      />
      <MainStack.Screen
        name="NutritionalAnalysis"
        component={NutritionalAnalysisScreen}
        options={{ title: 'Analyse nutritionnelle' }}
      />
      <MainStack.Screen
        name="AiAnalysis"
        component={AiAnalysisScreen}
        options={{ title: 'Analyse IA' }}
      />
      <MainStack.Screen
        name="Alternatives"
        component={AlternativesScreen}
        options={{ title: 'Alternatives' }}
      />
      <MainStack.Screen
        name="Comparison"
        component={ComparisonScreen}
        options={{ title: 'Comparaison' }}
      />
    </MainStack.Navigator>
  );
}

export function RootNavigator() {
  const { isBootstrapping, isAuthenticated } = useAuth();

  // Figure 3: Splash screen checks "Session valide ?" before routing.
  if (isBootstrapping) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      {isAuthenticated ? <MainNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  scanTabButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -14,
    borderWidth: 3,
    borderColor: colors.surface,
  },
});
