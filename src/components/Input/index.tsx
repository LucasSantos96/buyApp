
import { TextInput, TextInputProps } from 'react-native'
import React from 'react'
import { styles } from './styles'

export const Input = ({...rest}:TextInputProps) => {
  return (
    <TextInput {...rest} style={styles.containder}
    placeholderTextColor={"#74798b"}/>
  )
}

