import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { getComments, getPostDetail, getUserDetail } from '@/services/api';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function PostDetail() {
  const { id, userId } = useLocalSearchParams<{ id: string; userId: string }>();
  const [user, setUser] = useState<any>(null);
  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any>([]);

  useEffect(() => {
    if (id) {
      getPostDetail(Number(id)).then((res) => {
        setPost(res.data);
      });
    }
  }, [id]);

  useEffect(() => {
    if (userId) {
      getUserDetail(Number(userId)).then((res) => {
        setUser(res.data);
      });
    }
  }, [userId]);

  useEffect(() => {
    if (id) {
      getComments(Number(id)).then((res) => {
        setComments(res.data);
      }).catch((error) => {
        console.log("error fetching comments", error);
      });
    }
  }, [id]);

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollView}>
        <ThemedText style={styles.title}>{post?.title}</ThemedText>
        <ThemedText style={styles.body}>{post?.body}</ThemedText>
        
        <View style={styles.divider} />
        
        <ThemedText style={styles.sectionTitle}>Post Created By</ThemedText>
        <ThemedText style={styles.text}>Name: {user?.name}</ThemedText>
        <ThemedText style={styles.text}>Email: {user?.email}</ThemedText>

        <View style={styles.divider} />

        <ThemedText style={styles.sectionTitle}>Comments ({comments.length})</ThemedText>
        {comments.length > 0 ? (
          comments.map((comment: any) => (
            <View key={comment.id} style={styles.commentBox}>
              <ThemedText style={styles.commentName}>{comment.name}</ThemedText>
              <ThemedText style={styles.commentEmail}>{comment.email}</ThemedText>
              <ThemedText style={styles.commentBody}>{comment.body}</ThemedText>
            </View>
          ))
        ) : (
          <ThemedText style={styles.noComments}>No comments yet</ThemedText>
        )}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    padding: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    lineHeight: 24,
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  text: {
    fontSize: 13,
    marginBottom: 6,
    lineHeight: 18,
  },
  commentBox: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#f5f5f5',
  },
  commentName: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
    color: '#000',
  },
  commentEmail: {
    fontSize: 12,
    marginBottom: 6,
    opacity: 0.7,
    color: '#000',
  },
  commentBody: {
    fontSize: 12,
    lineHeight: 18,
    color: '#000',
  },
  noComments: {
    fontSize: 13,
    textAlign: 'center',
    marginVertical: 20,
    opacity: 0.6,
  },
});
