INSERT INTO categories (slug, name, sort_order) VALUES
  ('models', 'Models & releases', 1),
  ('robotics', 'Robotics & hardware', 2),
  ('chips', 'Chips & infrastructure', 3),
  ('research', 'Research', 4),
  ('products', 'Products & tools', 5),
  ('business', 'Business', 6),
  ('policy', 'Policy & safety', 7),
  ('tech', 'Wider tech', 8),
  ('security', 'Security & Hacking', 9),
  ('software', 'Software & Dev', 10)
ON CONFLICT (slug) DO UPDATE
SET name = EXCLUDED.name, sort_order = EXCLUDED.sort_order;

INSERT INTO stories (id, title, summary, source, url, published_at, verified) VALUES
  ('1', '[SAMPLE] A new humanoid robot is announced for home use', 'Short summary written by the model goes here, so visitors know what happened without leaving the page.', 'Source name', '#', now() - interval '12 minutes', TRUE),
  ('2', '[SAMPLE] A chipmaker raises a new round to expand data centers', 'Cross-listed: this story appears under both Chips & infrastructure and Business.', 'Source name', '#', now() - interval '38 minutes', TRUE),
  ('3', '[SAMPLE] A coding assistant adds a new editor feature', 'Short summary written by the model goes here, so visitors know what happened without leaving the page.', 'Source name', '#', now() - interval '45 minutes', TRUE),
  ('4', '[SAMPLE] A new model version ships with a larger context window', 'Short summary written by the model goes here, so visitors know what happened without leaving the page.', 'Source name', '#', now() - interval '180 minutes', TRUE),
  ('5', '[SAMPLE] Lawmakers publish a draft proposal on AI oversight', 'Short summary written by the model goes here, so visitors know what happened without leaving the page.', 'Source name', '#', now() - interval '300 minutes', TRUE),
  ('6', '[SAMPLE] A data center power deal is signed', 'Short summary written by the model goes here, so visitors know what happened without leaving the page.', 'Source name', '#', now() - interval '400 minutes', TRUE),
  ('7', '[SAMPLE] A robot dog gets a major software update', 'Short summary written by the model goes here, so visitors know what happened without leaving the page.', 'Source name', '#', now() - interval '700 minutes', TRUE),
  ('8', '[SAMPLE] A lawsuit over training data moves forward', 'Found via search and not yet confirmed by an official source, so it carries no Verified badge.', 'Source name', '#', now() - interval '900 minutes', FALSE),
  ('9', '[SAMPLE] A new paper reports a faster way to train small models', 'Short summary written by the model goes here, so visitors know what happened without leaving the page.', 'Source name', '#', now() - interval '1500 minutes', FALSE),
  ('10', '[SAMPLE] A big tech company reorganizes its devices team', 'Short summary written by the model goes here, so visitors know what happened without leaving the page.', 'Source name', '#', now() - interval '1700 minutes', TRUE)
ON CONFLICT (id) DO NOTHING;

INSERT INTO story_categories (story_id, category_slug) VALUES
  ('1', 'robotics'), ('1', 'products'),
  ('2', 'chips'), ('2', 'business'),
  ('3', 'products'), ('3', 'models'),
  ('4', 'models'),
  ('5', 'policy'),
  ('6', 'chips'), ('6', 'business'),
  ('7', 'robotics'),
  ('8', 'policy'), ('8', 'business'),
  ('9', 'research'),
  ('10', 'tech')
ON CONFLICT DO NOTHING;
