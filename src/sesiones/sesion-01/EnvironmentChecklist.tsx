import { Text, View } from 'react-native';

import type { EnvironmentCheck } from './environment.types';

const ENVIRONMENT_CHECKS: EnvironmentCheck[] = [
  { id: 'node', label: 'Node.js compatible', platform: 'General' },
  { id: 'npm', label: 'npm disponible', platform: 'General' },
  { id: 'git', label: 'Git disponible', platform: 'General' },
  { id: 'android-studio', label: 'Android Studio y SDK', platform: 'Android' },
  { id: 'emulator', label: 'Emulador Android o dispositivo', platform: 'Android' },
  { id: 'xcode', label: 'Xcode disponible en macOS', platform: 'iOS' },
  { id: 'cocoapods', label: 'CocoaPods disponible', platform: 'iOS' },
];

export function EnvironmentChecklist() {
  return (
    <View>
      <Text>Preparación del entorno Community CLI</Text>
      {ENVIRONMENT_CHECKS.map(check => (
        <Text key={check.id}>
          {check.platform}: {check.label}
        </Text>
      ))}
    </View>
  );
}
