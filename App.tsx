import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import ErrorBoundary from './src/components/ErrorBoundary';
import { LanguageProvider } from './src/context/LanguageContext';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return (
    <LanguageProvider>
      <ErrorBoundary>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </ErrorBoundary>
    </LanguageProvider>
  );
};

export default App;
