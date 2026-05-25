import express, { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const app = express();
app.use(express.json()); // Allows our app to read JSON sent in the request body

// A fake "secret key" used to sign our JWTs. In real life, keep this hidden!
const JWT_SECRET = 'super_secret_club_key_123';

// 1. Mock Database (In-Memory)
// We are using a simple array to act as our database table for users.
interface User {
  id: number;
  email: string;
  passwordHash: string;
}
const usersDatabase: User[] = [];

// --- ROUTES ---

// 2. SIGNUP (Registration)
app.post('/signup', async (req: Request, res: Response): Promise<any> => {
  const { email, password } = req.body;

  // Simple validation
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  // Check if user already exists
  const userExists = usersDatabase.find(user => user.email === email);
  if (userExists) {
    return res.status(400).json({ message: 'User already exists!' });
  }

  // CRITICAL STEP: Hash the password. Never store plain text!
  // The '10' is the salt rounds (how hard the computer works to scramble it)
  const hashedPassword = await bcrypt.hash(password, 10);

  // Save the new user to our mock database
  const newUser: User = {
    id: usersDatabase.length + 1,
    email,
    passwordHash: hashedPassword
  };
  usersDatabase.push(newUser);

  res.status(201).json({ 
    message: 'User registered successfully!', 
    userId: newUser.id 
  });
});

// 3. LOGIN (Authentication)
app.post('/login', async (req: Request, res: Response): Promise<any> => {
  const { email, password } = req.body;

  // Find the user by email
  const user = usersDatabase.find(user => user.email === email);
  if (!user) {
    return res.status(400).json({ message: 'Invalid email or password' });
  }

  // CRITICAL STEP: Compare the incoming plain password with the saved hash
  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    return res.status(400).json({ message: 'Invalid email or password' });
  }

  // If password is correct, generate a JWT (The Hand-Stamp)
  // We put the user's ID and email inside the token payload
  const token = jwt.sign(
    { userId: user.id, email: user.email }, 
    JWT_SECRET, 
    { expiresIn: '1h' } // Token expires in 1 hour
  );

  // Send the token back to the user
  res.json({
    message: 'Login successful!',
    token: token
  });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Auth learning server is running on http://localhost:${PORT}`);
});