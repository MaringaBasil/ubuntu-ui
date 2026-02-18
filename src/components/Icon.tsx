import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, color = '#000', style }) => {
  return <MaterialCommunityIcons name={name} size={size} color={color} style={style} />;
};

export default Icon;