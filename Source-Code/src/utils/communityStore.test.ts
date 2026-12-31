import { describe, expect, it } from 'vitest';
import {
  INITIAL_COMMUNITY_POSTS,
  addPostComment,
  createCommunityPost,
  togglePostLike,
} from './communityStore';

describe('Movira Community Store', () => {
  it('allows learners to create experience and achievement posts', () => {
    const next = createCommunityPost(INITIAL_COMMUNITY_POSTS, {
      authorName: 'Aarav',
      postType: 'achievement',
      danceName: 'Karagattam',
      content: 'Completed Karagam Balance Walk!',
      achievementBadge: 'First Step',
      accentColor: '#C84B31',
    });

    expect(next.length).toBe(INITIAL_COMMUNITY_POSTS.length + 1);
    expect(next[0].authorName).toBe('Aarav');
    expect(next[0].achievementBadge).toBe('First Step');
  });

  it('toggles likes and adds comments on posts', () => {
    const postId = INITIAL_COMMUNITY_POSTS[0].id;
    const baseLikes = INITIAL_COMMUNITY_POSTS[0].likes;

    const liked = togglePostLike(INITIAL_COMMUNITY_POSTS, postId);
    expect(liked[0].likedByMe).toBe(true);
    expect(liked[0].likes).toBe(baseLikes + 1);

    const commented = addPostComment(liked, postId, 'Monisha', 'Awesome progress!');
    expect(commented[0].comments.some((c) => c.text === 'Awesome progress!')).toBe(true);
  });
});
