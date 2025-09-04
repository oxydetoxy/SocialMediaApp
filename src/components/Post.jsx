import {
  ChatBubbleOutline,
  DeleteOutline,
  Favorite,
  FavoriteBorder,
  MoreVert,
} from "@mui/icons-material";
import { Avatar, Typography } from "@mui/material";
import { likePost } from "../Actions/Post";
import toast from "react-hot-toast";
import React, { useState } from "react";
import { useDispatch } from "react-redux";

const Post = ({
  postId,
  caption,
  postImage,
  likes = [],
  comments = [],
  ownerImage,
  ownerName,
  ownerId,
  isDelete = false,
  isAccount = false,
}) => {
  const [liked, setLiked] = useState(false);
  const dispatch = useDispatch();

  const handleLike = () => {
    setLiked(!liked);
    dispatch(likePost(postId));

    if (!liked) {
      toast.success(`You liked ${ownerName}'s post!`);
    } else {
      toast.error(`You unliked ${ownerName}'s post.`);
    }
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="w-[700px] h-[600px] bg-gray-500 flex flex-col gap-3 justify-center items-center text-white p-4 rounded-xl">
        {isAccount && (
          <button className="bg-red-500 p-2 rounded-full">
            <MoreVert />
          </button>
        )}

        <img src={postImage} alt={caption} width="400px" className="rounded-md" />

        <Typography>Caption: {caption}</Typography>

        <div className="flex w-[400px] items-center gap-2">
          <Avatar src={ownerImage} />
          <Typography mt="9px">{ownerName}</Typography>
        </div>

        <button>
          <Typography>{likes.length} likes</Typography>
        </button>

        <div className="flex w-[400px] gap-4 justify-start">
          <button onClick={handleLike}>
            {liked ? <Favorite /> : <FavoriteBorder />}
          </button>
          <button>
            <ChatBubbleOutline />
          </button>
          {isDelete && (
            <button>
              <DeleteOutline />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Post;
