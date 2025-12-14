-- Seed some demo users
INSERT INTO users (id, email, username, full_name, bio, avatar_url) VALUES
  ('00000000-0000-0000-0000-000000000001', 'john@example.com', 'johndoe', 'John Doe', 'Photography enthusiast', '/placeholder.svg?height=100&width=100'),
  ('00000000-0000-0000-0000-000000000002', 'jane@example.com', 'janesmith', 'Jane Smith', 'Travel blogger', '/placeholder.svg?height=100&width=100'),
  ('00000000-0000-0000-0000-000000000003', 'mike@example.com', 'mikejohnson', 'Mike Johnson', 'Food lover', '/placeholder.svg?height=100&width=100')
ON CONFLICT (id) DO NOTHING;

-- Seed some demo posts
INSERT INTO posts (id, user_id, image_url, caption, created_at) VALUES
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', '/placeholder.svg?height=600&width=600', 'Beautiful sunset today!', NOW() - INTERVAL '2 hours'),
  ('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002', '/placeholder.svg?height=600&width=600', 'Beach vibes', NOW() - INTERVAL '5 hours'),
  ('10000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', '/placeholder.svg?height=600&width=600', 'Hiking adventures', NOW() - INTERVAL '1 day'),
  ('10000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000003', '/placeholder.svg?height=600&width=600', 'Delicious pasta!', NOW() - INTERVAL '3 hours')
ON CONFLICT (id) DO NOTHING;

-- Seed some likes
INSERT INTO likes (user_id, post_id) VALUES
  ('00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001'),
  ('00000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000001'),
  ('00000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000002')
ON CONFLICT (user_id, post_id) DO NOTHING;

-- Seed some comments
INSERT INTO comments (user_id, post_id, content) VALUES
  ('00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'Amazing shot!'),
  ('00000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000001', 'Love the colors!'),
  ('00000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000002', 'Looks so relaxing!')
ON CONFLICT DO NOTHING;

-- Seed some follows
INSERT INTO follows (follower_id, following_id) VALUES
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002'),
  ('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001'),
  ('00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001')
ON CONFLICT (follower_id, following_id) DO NOTHING;
