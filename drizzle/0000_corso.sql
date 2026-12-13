CREATE TABLE learners (
  id TEXT PRIMARY KEY, first_name TEXT NOT NULL, last_name TEXT NOT NULL,
  email TEXT NOT NULL, phone TEXT NOT NULL, code_hash TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX learners_email ON learners(email, code_hash);
--> statement-breakpoint
CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY, learner_id TEXT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX sessions_expiry ON sessions(expires_at);
--> statement-breakpoint
CREATE TABLE visits (
  learner_id TEXT NOT NULL REFERENCES learners(id) ON DELETE CASCADE, lesson INTEGER NOT NULL,
  visited_at INTEGER NOT NULL, PRIMARY KEY (learner_id, lesson)
);
--> statement-breakpoint
CREATE TABLE attempts (
  learner_id TEXT NOT NULL REFERENCES learners(id) ON DELETE CASCADE, id TEXT NOT NULL,
  quiz TEXT NOT NULL, revision INTEGER NOT NULL, answers TEXT NOT NULL,
  cursor INTEGER NOT NULL, updated_at INTEGER NOT NULL, submitted_at INTEGER,
  score INTEGER, PRIMARY KEY (learner_id, id)
);
--> statement-breakpoint
CREATE INDEX attempt_learner_quiz ON attempts(learner_id, quiz, updated_at DESC);
--> statement-breakpoint
CREATE TABLE request_limits (
  key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX request_limits_expiry ON request_limits(expires_at);

