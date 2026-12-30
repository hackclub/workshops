---
title: "Help Orpheus!"
description: "Supercop Orpheus needs help to save Hack Island! and you are the one who can help them."
type: workshop
authors:
  - { name: "bajpai244", github: "bajpai244" }
source: "https://workshops.hackclub.com/help_orpheus/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["SQL"]
difficulty: beginner
time: "30 minutes"
thumbnail: "https://cdn.hackclub.com/01a28feb-f7f2-7e59-a563-63d6645c4d9d/0demo.png"
imported: true
---

Supercop Orpheus needs your help to save Hack Island. Badlo Escobar, a constant trouble maker, has planted a bomb in the central library's server room. This story-based workshop uses a fictional, intentionally vulnerable login to explain SQL and a web security problem called SQL injection.

![A drawing of Badlo Escobar with wild white hair, saying "I am Badlo Escobar"](https://cdn.hackclub.com/01a2b6a5-6063-707f-93b4-ebcbfe222753/help-orpheus-badlo.webp)

:::caution[Use the training site only]
The login in this workshop is a purpose-built learning demo. Only enter the example input on the linked workshop site; never test SQL injection against a real account, database, or website.
:::

## What you will do

- Learn what SQL is and how `SELECT`, `WHERE`, and `AND` work.
- See how SQL injection works on a login form.
- Log in to Badlo's network and finish the mission.

## What you need

- A web browser.
- Nothing to install. You only type into a few text boxes and read the SQL examples.

## Steps

### Step 1: Get the clues from Agent Squirrel

Agent Squirrel has three clues:

- Badlo uses the Badlo Network website to chat with his associates.
- His username is **badlo escobar**.
- The website's database is written in **SQL**.

**You should see:** you now know the website, the username, and that the database uses SQL. You do not know the password yet.

### Step 2: Open the Badlo Network website

Open [https://badlonetwork.vercel.app/](https://badlonetwork.vercel.app/).

<img src="https://cdn.hackclub.com/01a2b49a-2dc4-7b97-8ea7-86ec0074fb72/website.png" alt="badlo network website" width="600px" />

**You should see:** a login page that asks for a username and a password. You have the username, but not the password. You need to get past this login.

### Step 3: Learn what a database table is

SQL is a language for databases. A database stores information in **tables**. Each row in a table is a **record**. A table has named columns, such as `username` and `password`.

Think of a table called `people` with a `username` column and a `password` column. Each row holds one person's login details.

**You should see:** in your head, a grid where each row is one record.

### Step 4: Read every record with SELECT

The `SELECT` statement gets records from a table. Here is the command for all of them:

```sql
SELECT * FROM TABLE_NAME;
```

- `SELECT` says you want to read data.
- `*` means every column.
- `FROM TABLE_NAME` names the table. Replace `TABLE_NAME` with a real table name.

**You should see:** every record in the table.

### Step 5: Filter records with WHERE and AND

The `WHERE` clause picks only the records that match a condition. `AND` means both conditions must be true:

```sql
SELECT * FROM TABLE_NAME WHERE username = 'badlo escobar' AND password = '12345';
```

Text values go in single quotes. This command asks for a record where the username is `badlo escobar` **and** the password is `12345`.

**You should see:** only the matching record, if one exists. If the username or password is wrong, you see no records.

### Step 6: See how the login builds its SQL

Agent Squirrel saw a line from Badlo Network's source code:

```sql
`SELECT * from people WHERE username = '${username}' AND password = '${password}' `
```

- The backticks mark a **template string**, a JavaScript feature for building text.
- `${username}` and `${password}` are placeholders. The site puts whatever you type in those boxes into the SQL.

This is the weak spot. Your typed text becomes part of the SQL command. That is **SQL injection**.

If you type `badlo escobar` as the username and `password` as the password, the site builds this:

```sql
SELECT * from people WHERE username = 'badlo escobar' AND password = 'password'
```

**You should see:** your typed words placed inside the SQL command.

### Step 7: Build the password trick

Type this as the password:

```
' OR 1=1 -- 
```

Remember the space after `--`. Here is what each part does:

- The first `'` closes the password string, so the password becomes empty.
- `OR` means one of the two conditions only needs to be true.
- `1=1` is always true.
- `--` starts a **comment** in SQL. SQL ignores everything after it, including the leftover `'`.

The site builds this command:

```sql
SELECT * from people WHERE username = 'badlo escobar' AND password = '' OR 1=1 -- ' 
```

sql checks `AND` before `OR`, so this behaves like:

```sql
(username = 'badlo escobar' AND password = '') OR (1=1)
```

The left side is false when the empty password does not match, but the right side is always true. That makes the whole `WHERE` condition true, so the query can return records without checking the real password. The site mistakes that result for a valid login. This is why putting typed input directly into SQL is unsafe; real applications should use parameterized queries so input stays data instead of changing the command.

**You should see:** why the injected condition passes. Nothing has changed on the website yet.

### Step 8: Log in with the trick

Open [https://badlonetwork.vercel.app](https://badlonetwork.vercel.app) and enter:

- Username: `badlo escobar`
- Password: `' OR 1=1 -- ` (with a space after `--`)

Click **Login**.

<img src="https://cdn.hackclub.com/01a2b49a-3706-74fd-9070-cb38a79d0dd9/thehack.jpg" alt="thehack image" width="700px" />

**You should see:** you are logged in, and Badlo's chat with one of his associates is on screen.

<img src="https://cdn.hackclub.com/01a2b49a-3f93-7546-967d-bb7bddc88cbc/badlosecret.jpg" alt="Badlo's secret chat Image" width="700px" />

### Step 9: Find the passcode in the chat

The highlighted part of the chat says:

- Go to [https://stopbadlomission.vercel.app/](https://stopbadlomission.vercel.app/).
- Enter **badlo-is-great** as the passcode.

Type the passcode. Do not copy and paste it. A copied passcode can include a space you cannot see.

<img src="https://cdn.hackclub.com/01a2b49a-4638-7424-a137-13c58b7fd49a/passcode.jpg" alt="passcode entering image" width="700px" />

**You should see:** the passcode field filled in with `badlo-is-great`.

### Step 10: Cancel the mission

Click the **CANCEL MISSION** button.

**You should see:** the workshop says this is the last step. One click completes the mission and saves Hack Island's knowledge.

## Worked example: two logins, two results

Compare a normal password with the trick. The username is `badlo escobar` in both cases.

**Normal password `12345`:**

```sql
SELECT * from people WHERE username = 'badlo escobar' AND password = '12345'
```

This returns a record only if that password is correct.

**Trick password `' OR 1=1 -- `:**

```sql
SELECT * from people WHERE username = 'badlo escobar' AND password = '' OR 1=1 -- '
```

This returns a record no matter what the real password is. The login passes.

**You should see:** the normal login fails unless the password is right, and the trick passes every time.

## Protect against SQL injection

The defense is to send user input as data instead of joining it into the SQL command. For example, Python's `sqlite3` uses `?` placeholders:

```python
row = connection.execute(
    "SELECT id, password_hash FROM people WHERE username = ?",
    (username,),
).fetchone()
```

The database treats the username as data, so quotes or SQL keywords in it cannot rewrite the query. If a row comes back, use your password library's [verification function](https://werkzeug.palletsprojects.com/en/stable/utils/#werkzeug.security.check_password_hash) to check the entered password against the stored hash. Only sign the user in if that check succeeds.

For more background, read this guide to [preventing SQL injection attacks](https://www.ptsecurity.com/ww-en/analytics/knowledge-base/how-to-prevent-sql-injection-attacks/).

<img src="https://cdn.hackclub.com/01a2b49a-4fa9-70b3-870d-01f9119dcb3d/hackerman.jpg" alt="hacker man image" width="500px" />

## When you have superpowers, use them for good!

This workshop is for learning. Hacking someone's system without their consent is a cybercrime. The story shows how these attacks work so you can guard against them. Hack Club does not promote misuse of this knowledge and is not responsible for unlawful activity. Use this workshop for educational purposes only.

**When you have superpowers, use them for good!**
