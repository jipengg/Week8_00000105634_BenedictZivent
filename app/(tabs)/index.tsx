import { useRouter } from 'expo-router';
import { useContext, useEffect } from 'react';
import { Button, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { PostContext } from '@/context/PostContext';

export default function HomeScreen() {
  const router = useRouter();
  const { posts, fetchPosts } = useContext(PostContext);

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Posts</ThemedText>
        <Button
          title="Add New Post"
          onPress={() => router.push("/addPost")}
        />
      </ThemedView>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent}>
        {posts.map((post, index) => (
          <Pressable
            key={post.id}
            style={styles.postCard}
            onPress={() =>
              router.push({
                pathname: "/postDetail",
                params: {
                  id: post.id,
                  userId: post.userId,
                },
              })
            }
          >
            <View style={styles.postNumber}>
              <ThemedText style={styles.numberText}>Post Number: {index + 1}</ThemedText>
            </View>
            <ThemedText style={styles.postTitle}>Title: {post.title}</ThemedText>
            <ThemedText style={styles.postBody}>Body: {post.body}</ThemedText>
          </Pressable>
        ))}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 10,
    gap: 10,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  postCard: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#f9f9f9',
  },
  postNumber: {
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  numberText: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#000',
  },
  postTitle: {
    fontWeight: '600',
    fontSize: 13,
    marginTop: 8,
    marginBottom: 6,
    color: '#000',
  },
  postBody: {
    fontSize: 12,
    lineHeight: 18,
    color: '#555',
  },
});
