CREATE TABLE todo (
    todo_id UUID PRIMARY KEY,
    title VARCHAR(2048) NOT NULL,
    description VARCHAR(4096),
    due TIMESTAMP,
    status VARCHAR(32) NOT NULL 
      CHECK (status IN ('Draft', 'InProgress', 'Completed', 'Cancelled', 'Archived')),
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
