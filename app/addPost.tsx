import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { PostContext } from '@/context/PostContext';
import { postData } from '@/services/api';
import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { Alert, Button, StyleSheet, TextInput, View } from 'react-native';

export default function AddPost() {
  const router = useRouter();
  const { addPostToFront } = useContext(PostContext);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [userId, setUserId] = useState('');

  const handleSubmit = () => {
    if (!title || !body || !userId) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    postData({
      title,
      body,
      userId: Number(userId),
    })
      .then((res) => {
        // Create new post with high ID to appear first
        const newPost = {
          id: 1000 + Math.floor(Math.random() * 9000),
          title,
          body,
          userId: Number(userId),
        };
        console.log('Adding post:', newPost);
        addPostToFront(newPost);
        Alert.alert('Success', 'Post created successfully');
        setTitle('');
        setBody('');
        setUserId('');
        router.back();
      })
      .catch((error) => {
        Alert.alert('Error', 'Failed to create post');
        console.log('error', error);
      });
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.form}>
        <ThemedText type="title">Create New Post</ThemedText>

        <ThemedText style={styles.label}>Title</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Enter post title"
          value={title}
          onChangeText={setTitle}
          placeholderTextColor="#999"
        />

        <ThemedText style={styles.label}>Body</ThemedText>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Enter post body"
          value={body}
          onChangeText={setBody}
          multiline
          numberOfLines={5}
          placeholderTextColor="#999"
        />

        <ThemedText style={styles.label}>User ID</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Enter user ID"
          value={userId}
          onChangeText={setUserId}
          keyboardType="numeric"
          placeholderTextColor="#999"
        />

        <View style={styles.buttonContainer}>
          <View style={styles.buttonWrapper}>
            <Button title="Submit" onPress={handleSubmit} />
          </View>
          <View style={styles.buttonWrapper}>
            <Button title="Cancel" onPress={handleCancel} color="red" />
          </View>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  form: {
    gap: 16,
  },
  label: {
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
    color: '#000',
  },
  textArea: {
    textAlignVertical: 'top',
    backgroundColor: '#fff',
    color: '#000',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 8,
  },
  buttonWrapper: {
    flex: 1,
  },
});
