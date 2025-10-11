import * as React from 'react';
import { View, TouchableOpacity, Modal, TextInput, Text, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { MessageCircle } from 'lucide-react-native';
import { supabase } from '../lib/supabase';

export function ChatbotDrawer() {
  const [open, setOpen] = React.useState(false);
  const [input, setInput] = React.useState('');
  const [messages, setMessages] = React.useState<{ role: 'user' | 'bot'; text: string }[]>([]);
  const [loading, setLoading] = React.useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { role: 'user', text: input }]);
    const userMessage = input;
    setInput('');
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const userId = user?.id;
      const { data, error } = await supabase.functions.invoke('chatbot-gemini', {
      body: { message: userMessage, userId },
      
    });
      setMessages((prev) => [...prev, { role: 'bot', text: `${data?.text}` || 'No response.' }]);
    } catch (e) {
      setMessages((prev) => [...prev, { role: 'bot', text: 'Error: Could not get response.' }]);
    }
    setLoading(false);
  };

  return (
    <>
      <TouchableOpacity
        style={{ position: 'absolute', right: 24, bottom: 80, zIndex: 1000, backgroundColor: '#fff', borderRadius: 32, padding: 12, elevation: 4, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8 }}
        onPress={() => setOpen(true)}
        activeOpacity={0.8}
      >
        <MessageCircle size={28} color="#007AFF" />
      </TouchableOpacity>
      <Modal
        visible={open}
        animationType="slide"
        transparent
        onRequestClose={() => setOpen(false)}
      >
        <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={() => setOpen(false)} />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}
        >
          <View style={{ backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, minHeight: 320, maxHeight: 480, padding: 16, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8 }}>
            <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 8 }}>Chatbot Helper</Text>
            <FlatList
              data={messages}
              keyExtractor={(_, i) => i.toString()}
              renderItem={({ item }) => (
                <View style={{ alignSelf: item.role === 'user' ? 'flex-end' : 'flex-start', marginVertical: 2, maxWidth: '80%' }}>
                  <Text style={{ backgroundColor: item.role === 'user' ? '#e0e0e0' : '#b2f2bb', borderRadius: 8, padding: 8 }}>{item.text}</Text>
                </View>
              )}
              contentContainerStyle={{ paddingBottom: 12 }}
            />
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
              <TextInput
                style={{ flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 8, marginRight: 8 }}
                placeholder="Ask me anything..."
                value={input}
                onChangeText={setInput}
                onSubmitEditing={handleSend}
                editable={!loading}
              />
              <TouchableOpacity onPress={handleSend} disabled={loading || !input.trim()} style={{ opacity: loading || !input.trim() ? 0.5 : 1 }}>
                <Text style={{ color: '#007AFF', fontWeight: 'bold', fontSize: 16 }}>Send</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
}
