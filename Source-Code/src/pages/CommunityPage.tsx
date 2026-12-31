import React, { useMemo, useState } from 'react';
import {
  Award,
  Heart,
  HelpCircle,
  MessageCircle,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import { FOLK_DANCE_CATALOG } from '../data/folkDanceCatalog';
import type { AuthUser } from '../state/authStore';
import type { AchievementBadge } from '../utils/dailyChallenges';
import type { CommunityPost, CommunityPostType } from '../utils/communityStore';

interface CommunityPageProps {
  user: AuthUser | null;
  posts: CommunityPost[];
  unlockedBadges: AchievementBadge[];
  onCreatePost: (params: {
    authorName: string;
    postType: CommunityPostType;
    danceName: string;
    content: string;
    achievementBadge?: string;
    accentColor: string;
  }) => void;
  onToggleLike: (postId: string) => void;
  onAddComment: (postId: string, authorName: string, text: string) => void;
}

export const CommunityPage: React.FC<CommunityPageProps> = ({
  user,
  posts,
  unlockedBadges,
  onCreatePost,
  onToggleLike,
  onAddComment,
}) => {
  const [filter, setFilter] = useState<'all' | CommunityPostType>('all');
  const [showComposer, setShowComposer] = useState(false);

  // Composer state
  const [postType, setPostType] = useState<CommunityPostType>('experience');
  const [selectedDanceId, setSelectedDanceId] = useState(FOLK_DANCE_CATALOG[0].id);
  const [selectedBadge, setSelectedBadge] = useState<string>('');
  const [content, setContent] = useState('');

  // Comments UI state
  const [openCommentsId, setOpenCommentsId] = useState<string | null>(null);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  const authorName = user?.name ?? 'Folk Enthusiast';

  const filteredPosts = useMemo(() => {
    if (filter === 'all') return posts;
    return posts.filter((p) => p.postType === filter);
  }, [posts, filter]);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    const dance = FOLK_DANCE_CATALOG.find((d) => d.id === selectedDanceId) ?? FOLK_DANCE_CATALOG[0];
    onCreatePost({
      authorName,
      postType,
      danceName: dance.name,
      content,
      achievementBadge: postType === 'achievement' ? selectedBadge || undefined : undefined,
      accentColor: dance.accentColor,
    });
    setContent('');
    setSelectedBadge('');
    setShowComposer(false);
  };

  const renderTypeBadge = (type: CommunityPostType, color: string) => {
    const label =
      type === 'achievement'
        ? 'Achievement'
        : type === 'question'
          ? 'Question'
          : 'Experience';
    return (
      <span
        style={{
          fontSize: 10,
          fontWeight: 800,
          padding: '3px 8px',
          borderRadius: 999,
          background: `${color}1f`,
          color,
        }}
      >
        {label}
      </span>
    );
  };

  return (
    <div className="page-scroll">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>Folk Community</h1>
        <button
          type="button"
          className="btn btn-primary"
          style={{ padding: '8px 12px', fontSize: 12 }}
          onClick={() => setShowComposer((s) => !s)}
        >
          <Sparkles size={14} /> {showComposer ? 'Close' : 'Share Post'}
        </button>
      </div>
      <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--text-muted)' }}>
        Share your practice milestones, badges, and tips with fellow folk dancers.
      </p>

      {/* Post Composer */}
      {showComposer && (
        <form className="card" style={{ padding: 16, marginBottom: 16 }} onSubmit={handlePublish}>
          <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 10 }}>
            Share with Movira Community
          </div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            {(
              [
                { id: 'experience', label: 'Experience', icon: <Users size={12} /> },
                { id: 'achievement', label: 'Achievement', icon: <Award size={12} /> },
                { id: 'question', label: 'Ask Question', icon: <HelpCircle size={12} /> },
              ] as { id: CommunityPostType; label: string; icon: React.ReactNode }[]
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                className={`chip ${postType === t.id ? 'active' : ''}`}
                onClick={() => setPostType(t.id)}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          <select
            value={selectedDanceId}
            onChange={(e) => setSelectedDanceId(e.target.value)}
            style={{
              width: '100%',
              padding: '9px 12px',
              borderRadius: 12,
              border: '1px solid var(--border)',
              background: 'var(--surface-alt)',
              color: 'var(--text)',
              fontSize: 13,
              marginBottom: 10,
            }}
          >
            {FOLK_DANCE_CATALOG.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.origin})
              </option>
            ))}
          </select>

          {postType === 'achievement' && unlockedBadges.length > 0 && (
            <select
              value={selectedBadge}
              onChange={(e) => setSelectedBadge(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: 12,
                border: '1px solid var(--border)',
                background: 'var(--surface-alt)',
                color: 'var(--text)',
                fontSize: 13,
                marginBottom: 10,
              }}
            >
              <option value="">Attach an unlocked badge (optional)</option>
              {unlockedBadges.map((b) => (
                <option key={b.id} value={b.title}>
                  🏅 {b.title}
                </option>
              ))}
            </select>
          )}

          <textarea
            rows={3}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your dance experience, milestone, or question..."
            style={{
              width: '100%',
              padding: 10,
              borderRadius: 12,
              border: '1px solid var(--border)',
              background: 'var(--surface-alt)',
              color: 'var(--text)',
              fontSize: 13,
              marginBottom: 10,
              outline: 'none',
            }}
          />

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            <Send size={14} /> Publish Post
          </button>
        </form>
      )}

      {/* Filter Tabs */}
      <div className="h-scroll" style={{ marginBottom: 14 }}>
        {(
          [
            { id: 'all', label: `All (${posts.length})` },
            { id: 'experience', label: 'Experiences' },
            { id: 'achievement', label: 'Achievements' },
            { id: 'question', label: 'Questions' },
          ] as { id: 'all' | CommunityPostType; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`chip ${filter === tab.id ? 'active' : ''}`}
            onClick={() => setFilter(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Community Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filteredPosts.map((post) => {
          const commentsOpen = openCommentsId === post.id;
          const draft = commentDrafts[post.id] ?? '';

          return (
            <div key={post.id} className="card" style={{ padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: post.accentColor,
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    fontSize: 15,
                    flexShrink: 0,
                  }}
                >
                  {post.authorName.charAt(0).toUpperCase()}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>{post.authorName}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {post.danceName} • {post.timeLabel}
                  </div>
                </div>
                {renderTypeBadge(post.postType, post.accentColor)}
              </div>

              {post.achievementBadge && (
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '5px 10px',
                    borderRadius: 10,
                    background: 'rgba(223, 134, 38, 0.14)',
                    color: 'var(--secondary)',
                    fontSize: 12,
                    fontWeight: 800,
                    marginBottom: 8,
                  }}
                >
                  <Award size={14} /> Unlocked Badge: {post.achievementBadge}
                </div>
              )}

              <p style={{ margin: '0 0 12px', fontSize: 13.5, lineHeight: 1.5 }}>{post.content}</p>

              {/* Actions */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  borderTop: '1px solid var(--border)',
                  paddingTop: 10,
                }}
              >
                <button
                  type="button"
                  onClick={() => onToggleLike(post.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 12,
                    fontWeight: 800,
                    color: post.likedByMe ? 'var(--primary)' : 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  <Heart size={16} fill={post.likedByMe ? 'currentColor' : 'none'} />
                  {post.likes}
                </button>
                <button
                  type="button"
                  onClick={() => setOpenCommentsId(commentsOpen ? null : post.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 12,
                    fontWeight: 800,
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  <MessageCircle size={16} />
                  {post.comments.length} {post.comments.length === 1 ? 'Reply' : 'Replies'}
                </button>
              </div>

              {/* Comments Drawer */}
              {commentsOpen && (
                <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
                  {post.comments.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 10 }}>
                      {post.comments.map((c) => (
                        <div
                          key={c.id}
                          style={{
                            padding: '8px 10px',
                            borderRadius: 10,
                            background: 'var(--surface-alt)',
                            fontSize: 12,
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                            <strong>{c.authorName}</strong>
                            <span style={{ color: 'var(--text-muted)', fontSize: 10 }}>{c.timeLabel}</span>
                          </div>
                          <div>{c.text}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!draft.trim()) return;
                      onAddComment(post.id, authorName, draft);
                      setCommentDrafts((prev) => ({ ...prev, [post.id]: '' }));
                    }}
                    style={{ display: 'flex', gap: 6 }}
                  >
                    <input
                      type="text"
                      value={draft}
                      onChange={(e) =>
                        setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                      }
                      placeholder="Write a supportive reply..."
                      style={{
                        flex: 1,
                        padding: '8px 10px',
                        borderRadius: 10,
                        border: '1px solid var(--border)',
                        background: 'var(--surface-alt)',
                        color: 'var(--text)',
                        fontSize: 12,
                        outline: 'none',
                      }}
                    />
                    <button type="submit" className="btn btn-primary" style={{ padding: '8px 12px' }} aria-label="Send reply">
                      <Send size={13} />
                    </button>
                  </form>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
