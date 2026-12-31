export type CommunityPostType = 'experience' | 'achievement' | 'question';

export interface CommunityComment {
  id: string;
  authorName: string;
  text: string;
  timeLabel: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  postType: CommunityPostType;
  danceName: string;
  content: string;
  achievementBadge?: string;
  likes: number;
  likedByMe: boolean;
  comments: CommunityComment[];
  timeLabel: string;
  accentColor: string;
}

const COMMUNITY_POSTS_KEY = 'movira_community_posts';

export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post_1',
    authorName: 'Meenakshi R.',
    postType: 'achievement',
    danceName: 'Bharathanatyam',
    content:
      'Finally mastered Tatta Adavu and Natta Adavu in full Araimandi without raising my shoulders! The 0.75x tempo mode in Lesson Player helped so much.',
    achievementBadge: 'Tamil Heritage Explorer',
    likes: 24,
    likedByMe: false,
    comments: [
      {
        id: 'c_1',
        authorName: 'Karthik V.',
        text: 'Congratulations! Keeping Araimandi steady is the hardest part at first.',
        timeLabel: '20m ago',
      },
    ],
    timeLabel: '1h ago',
    accentColor: '#A61C3C',
  },
  {
    id: 'post_2',
    authorName: 'Harpreet S.',
    postType: 'experience',
    danceName: 'Bhangra',
    content:
      'Practiced Bhangra Chaal for 15 minutes with the 112 BPM Dhol metronome today. My calves are burning, but the shoulder bounce finally feels effortless!',
    likes: 18,
    likedByMe: false,
    comments: [
      {
        id: 'c_2',
        authorName: 'Ananya D.',
        text: 'Try Jhumar next—it is such a fun contrast to Chaal!',
        timeLabel: '45m ago',
      },
    ],
    timeLabel: '3h ago',
    accentColor: '#D96B27',
  },
  {
    id: 'post_3',
    authorName: 'Divya K.',
    postType: 'question',
    danceName: 'Karagattam',
    content:
      'Any tips for keeping the neck level during the Karagattam 360° spin? I tend to tilt slightly on the pivot.',
    likes: 11,
    likedByMe: false,
    comments: [
      {
        id: 'c_3',
        authorName: 'Selvam M.',
        text: 'Spot a fixed point at eye level and keep your knees soft like springs during the pivot!',
        timeLabel: '2h ago',
      },
    ],
    timeLabel: '5h ago',
    accentColor: '#C84B31',
  },
  {
    id: 'post_4',
    authorName: 'Priya N.',
    postType: 'achievement',
    danceName: 'Kolattam',
    content:
      'Unlocked the First Step & Daily Challenger badges today after practicing Pongal Kolattam stick patterns with my sister!',
    achievementBadge: 'Daily Challenger',
    likes: 31,
    likedByMe: false,
    comments: [],
    timeLabel: 'Yesterday',
    accentColor: '#00796B',
  },
];

export function loadCommunityPosts(): CommunityPost[] {
  if (typeof window === 'undefined' || !window.localStorage) return INITIAL_COMMUNITY_POSTS;
  try {
    const raw = window.localStorage.getItem(COMMUNITY_POSTS_KEY);
    return raw ? (JSON.parse(raw) as CommunityPost[]) : INITIAL_COMMUNITY_POSTS;
  } catch {
    return INITIAL_COMMUNITY_POSTS;
  }
}

export function saveCommunityPosts(posts: CommunityPost[]): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(COMMUNITY_POSTS_KEY, JSON.stringify(posts));
  } catch {
    // Ignore storage quota errors
  }
}

export function togglePostLike(posts: CommunityPost[], postId: string): CommunityPost[] {
  return posts.map((post) => {
    if (post.id !== postId) return post;
    const nextLiked = !post.likedByMe;
    return {
      ...post,
      likedByMe: nextLiked,
      likes: Math.max(0, post.likes + (nextLiked ? 1 : -1)),
    };
  });
}

export function addPostComment(
  posts: CommunityPost[],
  postId: string,
  authorName: string,
  text: string,
): CommunityPost[] {
  const trimmed = text.trim();
  if (!trimmed) return posts;
  return posts.map((post) => {
    if (post.id !== postId) return post;
    return {
      ...post,
      comments: [
        ...post.comments,
        {
          id: `c_${Date.now()}`,
          authorName,
          text: trimmed,
          timeLabel: 'Just now',
        },
      ],
    };
  });
}

export function createCommunityPost(
  posts: CommunityPost[],
  params: {
    authorName: string;
    postType: CommunityPostType;
    danceName: string;
    content: string;
    achievementBadge?: string;
    accentColor: string;
  },
): CommunityPost[] {
  const trimmed = params.content.trim();
  if (!trimmed) return posts;
  const newPost: CommunityPost = {
    id: `post_${Date.now()}`,
    authorName: params.authorName,
    postType: params.postType,
    danceName: params.danceName,
    content: trimmed,
    achievementBadge: params.achievementBadge || undefined,
    likes: 0,
    likedByMe: false,
    comments: [],
    timeLabel: 'Just now',
    accentColor: params.accentColor,
  };
  return [newPost, ...posts];
}
