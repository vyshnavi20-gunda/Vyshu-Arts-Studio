
import { useState } from "react";
import { FaHeart } from "react-icons/fa";

function LikeButton({ initialLikes = 0, artworkTitle = "artwork" }) {
    const [liked, setLiked] = useState(false);

    const likes = initialLikes + (liked ? 1 : 0);

    const handleLike = () => {
        setLiked((previous) => !previous);
    };

    return (
        <button
            type="button"
            className={`like-btn ${liked ? "liked" : ""}`}
            onClick={handleLike}
            aria-label={`${liked ? "Unlike" : "Like"} ${artworkTitle}`}
            aria-pressed={liked}
        >
            <FaHeart />
            <span>{likes}</span>
        </button>
    );
}

export default LikeButton;
