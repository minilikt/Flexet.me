import { SocialConnections } from '@/components/social-connections';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import * as React from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { useLanguage } from '@/lib/language';
import { translations } from '@/lib/translations';

export function SignUpForm({
  username,
  email,
  password,
  onUsernameChange,
  onEmailChange,
  onPasswordChange,
  onSubmit,
  loading,
  error,
  success,
  onNavigateToSignIn,
}: {
  username: string;
  email: string;
  password: string;
  onUsernameChange: (v: string) => void;
  onEmailChange: (v: string) => void;
  onPasswordChange: (v: string) => void;
  onSubmit: () => void;
  loading?: boolean;
  error?: string;
  success?: string;
  onNavigateToSignIn?: () => void;
}) {
  const passwordInputRef = React.useRef<TextInput>(null);
  const emailInputRef = React.useRef<TextInput>(null);
  const { language } = useLanguage();
  const t = translations[language];

  function onUsernameSubmitEditing() {
    emailInputRef.current?.focus();
  }
  function onEmailSubmitEditing() {
    passwordInputRef.current?.focus();
  }

  return (
    <View className="gap-6  w-full px-4 sm:px-0">
      <Card className="border-border/0 sm:border-border shadow-none sm:shadow-sm sm:shadow-black/5">
        <CardHeader>
          <CardTitle className="text-center text-xl sm:text-left">{t.createAccount}</CardTitle>
          <CardDescription className="text-center sm:text-left">
            {t.welcome}
          </CardDescription>
        </CardHeader>
        <CardContent className="gap-6">
          <View className="gap-6">
            <View className="gap-1.5">
              <Label htmlFor="username">{t.username}</Label>
              <Input
                id="username"
                placeholder={t.username}
                value={username}
                onChangeText={onUsernameChange}
                autoCapitalize="none"
                returnKeyType="next"
                onSubmitEditing={onUsernameSubmitEditing}
              />
            </View>
            <View className="gap-1.5">
              <Label htmlFor="email">{t.email}</Label>
              <Input
                ref={emailInputRef}
                id="email"
                placeholder={t.email}
                value={email}
                onChangeText={onEmailChange}
                keyboardType="email-address"
                autoComplete="email"
                autoCapitalize="none"
                onSubmitEditing={onEmailSubmitEditing}
                returnKeyType="next"
                submitBehavior="submit"
              />
            </View>
            <View className="gap-1.5">
              <View className="flex-row items-center">
                <Label htmlFor="password">{t.password}</Label>
              </View>
              <Input
                ref={passwordInputRef}
                id="password"
                placeholder={t.password}
                value={password}
                onChangeText={onPasswordChange}
                secureTextEntry
                returnKeyType="send"
                onSubmitEditing={onSubmit}
              />
            </View>
            {error ? <Text className="text-red-500 text-xs">{error}</Text> : null}
            {success ? <Text className="text-green-500 text-xs">{success}</Text> : null}
            <Button className="w-full" onPress={onSubmit} disabled={loading || !username || !email || !password}>
              <Text>{loading ? t.signingUp : t.continue}</Text>
            </Button>
          </View>
          <Text className="text-center text-sm">
            {t.alreadyHaveAccount}{' '}
            <Pressable
              onPress={onNavigateToSignIn}
            >
              <Text className="text-sm underline underline-offset-4">{t.signIn}</Text>
            </Pressable>
          </Text>
          {/* <View className="flex-row items-center">
            <Separator className="flex-1" />
            <Text className="text-muted-foreground px-4 text-sm">{t.or}</Text>
            <Separator className="flex-1" />
          </View>
          <SocialConnections /> */}
        </CardContent>
      </Card>
    </View>
  );
}
