import { useAppTheme } from "@/theme/designSystem";
import React, { useState } from "react";
import {
    Text,
    TextInput,
    TextInputProps,
    TextStyle,
    View,
    ViewStyle,
} from "react-native";
import { useInputTextStyles } from "./InputTextStyles";


export interface InputTextProps extends Omit<TextInputProps, "style"> {
  label?: string;
  icon?: string;
  error?: string;
  multiline?: boolean;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
}

export function InputText({
  label,
  icon,
  error,
  multiline = false,
  containerStyle,
  inputStyle,
  onFocus,
  onBlur,
  ...rest
}: InputTextProps) {
  const s = useInputTextStyles();
  const { colors } = useAppTheme();
  const [focused, setFocused] = useState(false);

  const handleFocus = (e: Parameters<NonNullable<TextInputProps["onFocus"]>>[0]) => {
    setFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: Parameters<NonNullable<TextInputProps["onBlur"]>>[0]) => {
    setFocused(false);
    onBlur?.(e);
  };

  return (
    <View style={[s.wrapper, containerStyle]}>
      {label && <Text style={s.label}>{label}</Text>}

      <View
        style={[
          s.inputContainer,
          focused && s.inputContainerFocused,
          !!error && s.inputContainerError,
        ]}
      >
        {icon && <Text style={s.icon}>{icon}</Text>}

        <TextInput
          style={[s.input, multiline && s.inputMultiline, inputStyle]}
          placeholderTextColor={colors.textSecondary + "80"}
          multiline={multiline}
          numberOfLines={multiline ? 3 : 1}
          autoCapitalize="none"
          autoCorrect={false}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...rest}
        />
      </View>

      {/* Error inline — solo se renderiza si hay mensaje */}
      {!!error && <Text style={s.errorText}>{error}</Text>}
    </View>
  );
}