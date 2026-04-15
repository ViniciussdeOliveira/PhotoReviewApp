import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CompositeNavigationProp, RouteProp } from '@react-navigation/native';

export type RootStackParamList = {
  TabNavigator: undefined;
  Details: { photoId: string; status: 'pending' | 'reviewed' };
  Camera: undefined;
};

export type TabParamList = {
  Pending: undefined;
  Reviewed: undefined;
};

export type NavigationProps = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList>,
  NativeStackNavigationProp<RootStackParamList>
>;

export type DetailsRouteProp = RouteProp<RootStackParamList, 'Details'>;