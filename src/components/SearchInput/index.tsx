import React, { memo, useCallback } from 'react';
import { TextInput, TextInputProps, View } from 'react-native';
import testIDs from '../../../e2e/testIds';
import CustomVectorIcon, { VectorIconType } from '../CustomVectorIcon';
import styles from './styles';
interface IProps extends TextInputProps {
  onClearText?:()=> void
}

const CustomSearchInput = ({ placeholder = 'Search products... ', onClearText, ...props }: IProps)=>{
  const handleClearText = useCallback(()=>{
    onClearText?.();
  },[onClearText]);
  return (
    <View style={styles.searchContainer}>
      <CustomVectorIcon
        type={VectorIconType.ION}
        name={'search-outline'} size={25} color="#7d7d7d"
      />
      <TextInput
        {...props}
        testID={testIDs.INPUT_SEARCH}
        placeholder={placeholder}
        style={styles.searchInput}
        placeholderTextColor="#9ca3af"
      />
      {props.value !== '' && <CustomVectorIcon
        isButton
        disabled={props.value === ''}
        onClick={handleClearText}
        type={VectorIconType.ION}
        name={'close-outline'} size={25} color="#414141"
      /> }

    </View>
  );
};

export default memo(CustomSearchInput);
