⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐ why do we use bycrptjs in express ⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐

🔒 Why we use bcryptjs (or bcrypt) in Express apps

When a user registers on your site they send a password.
If you store that password as plain text in the database, anyone who gets access to your DB (accidentally or via hacking) will see all users’ passwords. This is a huge security risk because:

People reuse passwords across multiple sites.

A database leak exposes everyone’s accounts.

Instead of storing the raw password, you store a hashed version of it.
Hashing turns the password into a fixed-length string that can’t be reversed back to the original easily.

bcrypt (or bcryptjs which is a pure JS implementation) is one of the most widely used libraries to do this hashing securely.

What bcryptjs actually does

Hashing with salt: It hashes the password plus a random “salt” to make each hash unique. Even if two users choose the same password, their hashes will differ.

Configurable work factor: You can set the number of “rounds” to slow down brute-force attacks.

const { default: bcrypt } = require('bcryptjs');
const hashPassword = await bcrypt.hash(password,10);