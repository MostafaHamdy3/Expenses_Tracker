import { View } from 'react-native';
import type { SvgProps } from 'react-native-svg';

// SVGs are compiled to components by react-native-svg-transformer in Metro; Jest gets a stub.
const SvgMock = ({ testID }: SvgProps) => <View testID={testID} />;

export default SvgMock;
