CREATE TABLE IF NOT EXISTS users (
    user_id integer NOT NULL GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_email TEXT NOT NULL UNIQUE,
    user_password_hash TEXT NOT NULL,
    created_at timestamptz NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS categories (
    category_id integer NOT NULL GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id integer NOT NULL REFERENCES users(user_id),
    category_name VARCHAR(255) NOT NULL,
    category_slug VARCHAR(255) NOT NULL
);

INSERT INTO categories (category_name, category_slug)
VALUES
    ('Housing', 'housing'),
    ('Utilities & Bills', 'utilities_bills'),
    ('Groceries', 'groceries'),
    ('Dining & Coffee', 'dining_coffee'),
    ('Transportation', 'transport'),
    ('Health', 'health'),
    ('Personal Care', 'personal_care'),
    ('Shopping', 'shopping'),
    ('Entertainment', 'entertainment'),
    ('Pets', 'pets'),
    ('Family', 'family'),
    ('Travel', 'travel'),
    ('Gifts & Occasions', 'gift_occasions'),
    ('Other', 'other')
ON CONFLICT DO NOTHING;


CREATE TABLE IF NOT EXISTS expenses (
    expense_id integer NOT NULL GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id integer NOT NULL REFERENCES users(user_id),
    amount numeric( 10, 2 ) CHECK (amount > 0) NOT NULL,
    expense_date date NOT NULL,
    category_id integer NOT NULL REFERENCES categories(category_id),
    description text,
    created_at timestamptz NOT NULL DEFAULT NOW(),
    updated_at timestamptz 

);