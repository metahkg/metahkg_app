import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useTheme } from "@react-navigation/native";
import moment from "moment";

import { AuthContext } from "../context/authContext";

import { ArrowDown, ArrowUp, MessageSquare, Trash } from "./icons/index";
import { customTheme } from "../constants/default-theme";
import { useCategories } from "../context/contentChangeContext";
import { User } from "@metahkg/api";

const Post = (props: {
  postId: number;
  score: number;
  title: string;
  author: User;
  category: number;
  comments: number;
  created: Date;
  postType?: string;
  deleteButton?: any;
  deletePost?: any;
}) => {
  const {
    postId,
    score,
    title,
    author,
    category,
    comments,
    created,
    deleteButton,
    deletePost,
  } = props;
  const { colors } = useTheme() as customTheme;
  const navigation = useNavigation();
  const { authState } = React.useContext(AuthContext);
  const categories = useCategories();

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: colors.bgColor, borderColor: colors.postBorder },
      ]}
    >
      <View style={styles.headerContainer}>
        <View style={styles.headerLeft}>
          <Text
            style={[
              styles.italicFont,
              { color: author.sex === "M" ? colors.blue : colors.red },
            ]}
            onPress={() => {
              navigation.navigate(
                "User" as never,
                { username: author.name } as never
              );
            }}
          >
            {author?.name}
          </Text>
          <Text style={[styles.dateText, { color: colors.text }]}>
            {" "}
            · {moment(created).fromNow()}
            {"  "}
          </Text>
        </View>
        <View style={styles.headerRight}>
          {/*<TouchableOpacity onPress={() => (isUpVoted() ? unVote() : upVote())}>*/}
          {score >= 0 ? (
            <ArrowUp
              width={22}
              height={22}
              strokeWidth={4}
              color={colors.icon}
            />
          ) : (
            <ArrowDown
              width={22}
              height={22}
              strokeWidth={4}
              color={colors.icon}
            />
          )}
          {/*</TouchableOpacity>*/}
          <Text style={[styles.score, { color: colors.text }]}>{score}</Text>

          <Text style={[styles.regularFont, { color: colors.text }]}>
            {"  "}
            {categories.find((c) => c.id === category)?.name}{" "}
          </Text>

          {deleteButton && author?.id === authState.userInfo?.id && (
            <TouchableOpacity
              style={styles.trash}
              activeOpacity={0.5}
              onPress={deletePost}
            >
              <Trash color={colors.red} width={20} height={20} />
            </TouchableOpacity>
          )}
        </View>
      </View>
      <Text
        style={[styles.title, { color: colors.text }]}
        onPress={() =>
          navigation.navigate("PostDetail" as never, {
            postId,
            category,
            comments,
            title,
          } as never)
        }
      >
        {title}
      </Text>
      {/*<Text
        numberOfLines={route.name === "PostDetail" ? 10000 : 10}
        style={[
          styles.regularFont,
          { color: colors.text },
        ]}
        onPress={() =>
            navigation.navigate("PostDetail", { postId, category, comments })
        }
      >
        {text}
      </Text>*/}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.centerAlign}
          activeOpacity={0.7}
          onPress={() =>
            navigation.navigate("PostDetail" as never, {
              postId,
              category,
              comments,
              title,
            } as never)
          }
        >
          <MessageSquare
            color={colors.icon}
            style={styles.commentIcon}
            width={20}
            height={20}
            strokeWidth={3}
          />
          <Text style={[styles.commentText, { color: colors.text }]}>
            {comments}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles: any = StyleSheet.create({
  container: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    marginBottom: 12,
    marginHorizontal: 8,
    elevation: 2,
    borderWidth: 1,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    fontSize: 13,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  headerRight: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  bottomContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
  },
  centerAlign: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: "rgba(0,0,0,0.03)",
  },
  title: {
    fontSize: 18,
    fontFamily: "OpenSans-Bold",
    lineHeight: 26,
    letterSpacing: 0.3,
  },
  score: {
    marginHorizontal: 6,
    fontFamily: "OpenSans-SemiBold",
    fontSize: 15,
    fontWeight: "600",
  },
  commentIcon: {
    marginBottom: -1,
  },
  commentText: {
    marginLeft: 6,
    fontFamily: "OpenSans-SemiBold",
    fontSize: 14,
    fontWeight: "600",
  },
  regularFont: {
    fontFamily: "OpenSans-Regular",
    fontSize: 13,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: "rgba(0,0,0,0.04)",
  },
  italicFont: {
    fontFamily: "OpenSans-Italic",
    fontSize: 14,
    fontWeight: "600",
  },
  dateText: {
    fontFamily: "OpenSans-Regular",
    fontSize: 12,
    opacity: 0.7,
  },
  link: {
    color: "#3b82f6",
    fontWeight: "bold",
  },
  trash: {
    padding: 4,
  },
});

export default Post;
