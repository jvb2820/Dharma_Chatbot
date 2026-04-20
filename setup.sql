-- 1. Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- 2. Create store_knowledge table
CREATE TABLE IF NOT EXISTS store_knowledge (
  id BIGSERIAL PRIMARY KEY,
  content TEXT NOT NULL,
  embedding VECTOR(1536), -- 1536 is the dimension for openai embeddings, adjust if using cohere
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create an index for faster similarity search
CREATE INDEX ON store_knowledge USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE store_knowledge ENABLE ROW LEVEL SECURITY;

-- 5. Create a policy to allow public read access
CREATE POLICY "Public Read Access" 
ON store_knowledge 
FOR SELECT 
USING (true);

-- 6. Create a function for vector similarity search
CREATE OR REPLACE FUNCTION match_store_knowledge (
  query_embedding VECTOR(1536),
  match_threshold FLOAT,
  match_count INT
)
RETURNS TABLE (
  id BIGINT,
  content TEXT,
  metadata JSONB,
  similarity FLOAT
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    store_knowledge.id,
    store_knowledge.content,
    store_knowledge.metadata,
    1 - (store_knowledge.embedding <=> query_embedding) AS similarity
  FROM store_knowledge
  WHERE 1 - (store_knowledge.embedding <=> query_embedding) > match_threshold
  ORDER BY similarity DESC
  LIMIT match_count;
END;
$$;
