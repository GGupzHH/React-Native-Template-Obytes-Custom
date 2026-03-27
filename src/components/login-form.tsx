import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import * as z from 'zod';

import { Button, ControlledInput, Text, View } from '@/components/ui';
import { translate } from '@/lib';

const schema = z.object({
  name: z.string({
    required_error: translate('account.req_username'),
  }),
  password: z
    .string({
      required_error: translate('account.req_password'),
    })
    .min(6, translate('account.min-pwd')),
});

export type FormType = z.infer<typeof schema>;

export type LoginFormProps = {
  onSubmit?: SubmitHandler<FormType>;
};

export const LoginForm = ({ onSubmit = () => {} }: LoginFormProps) => {
  const { handleSubmit, control } = useForm<FormType>({
    resolver: zodResolver(schema),
  });
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior="padding"
      keyboardVerticalOffset={10}
    >
      <View className="flex-1 justify-center p-4">
        <View className="items-center justify-center">
          <Text
            testID="form-title"
            className="pb-6 text-center text-4xl font-bold"
          >
            {translate('account.welcome')}
          </Text>

          <Text className="mb-6 max-w-xs text-center text-gray-500">
            {translate('account.title')}
          </Text>
        </View>

        <ControlledInput
          testID="name"
          control={control}
          name="name"
          label={translate('account.user_name')}
        />

        {/* <ControlledInput
          testID="email-input"
          control={control}
          name="email"
          label="Email"
        /> */}
        <ControlledInput
          testID="password-input"
          control={control}
          name="password"
          label={translate('account.password')}
          placeholder="***"
          secureTextEntry={true}
        />
        <Button
          textClassName="tracking-[.45em]"
          testID="login-button"
          label={translate('account.login')}
          onPress={handleSubmit(onSubmit)}
        />
      </View>
    </KeyboardAvoidingView>
  );
};
