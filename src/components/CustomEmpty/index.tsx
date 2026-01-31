import React from 'react';
import { Text, View } from 'react-native';
import testIDs from '../../../e2e/testIds';
import CustomVectorIcon, { VectorIconType } from '../CustomVectorIcon';
import styles from './styles';

interface IEmpty {
  content: string;
}
const CustomEmpty = ({ content = 'No Data' }: IEmpty) => {
  return (
    <View style={styles.container}>
      <CustomVectorIcon
        type={VectorIconType.FA6}
        name={'file-image'}
        size={100}
        color={'#cdcdcd'} />
      <Text testID={testIDs.TEXT_EMPTY} style={styles.content}>{content}</Text>
    </View>
  );
};

export default CustomEmpty;
