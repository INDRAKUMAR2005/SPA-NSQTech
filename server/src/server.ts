import express, { Request, Response } from 'express';
import cors from 'cors';
import mongoose, { Schema, Document } from 'mongoose';

const app = express();
const PORT = 3000;

const MONGO_URI = 'mongodb+srv://indrakumar252005_db_user:Indrakumar2005@cluster0.3mnyyb5.mongodb.net/mploychek?retryWrites=true&w=majority';

app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

interface IUser extends Document {
    id: number;
    username: string;
    role: 'General User' | 'Admin';
    details: string;
}

const UserSchema = new Schema<IUser>({
    id: { type: Number, unique: true, required: true },
    username: { type: String, required: true },
    role: { type: String, required: true, enum: ['General User', 'Admin'] },
    details: { type: String }
});

const UserModel = mongoose.model<IUser>('User', UserSchema);

interface IRecord extends Document {
    id: number;
    userId: number;
    data: string;
    accessLevel: string;
}

const RecordSchema = new Schema<IRecord>({
    id: { type: Number, unique: true, required: true },
    userId: { type: Number, required: true },
    data: { type: String, required: true },
    accessLevel: { type: String, required: true }
});

const RecordModel = mongoose.model<IRecord>('Record', RecordSchema);

const seedData = async () => {
    try {
        const userCount = await UserModel.countDocuments();
        if (userCount === 0) {
            await UserModel.insertMany([
                { id: 1, username: 'admin', role: 'Admin', details: 'Administrator Account with full access.' },
                { id: 2, username: 'user', role: 'General User', details: 'General User Account with standard access.' },
                { id: 3, username: 'user2', role: 'General User', details: 'Another General User.' }
            ]);
        }

        const recordCount = await RecordModel.countDocuments();
        if (recordCount === 0) {
            await RecordModel.insertMany([
                { id: 101, userId: 2, data: 'Project Alpha Confidential', accessLevel: 'Level 1' },
                { id: 102, userId: 2, data: 'HR Policy Document', accessLevel: 'Public' },
                { id: 103, userId: 2, data: 'Quarterly Report Q1', accessLevel: 'Level 2' },
                { id: 201, userId: 3, data: 'Onboarding Checklist', accessLevel: 'Public' }
            ]);
        }
    } catch (err) {
        console.error('Seeding error:', err);
    }
};

seedData();

const applyDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

app.get('/', (req: Request, res: Response) => {
    res.send('MPloyChek Backend Server is Running with MongoDB');
});

app.post('/api/login', async (req: Request, res: Response) => {
    const { userId, password, role } = req.body;

    try {
        const user = await UserModel.findOne({ username: userId, role: role });

        if (user) {
            if (password === 'password') {
                res.json({ success: true, user, token: 'dummy-jwt-token-' + user.id });
            } else {
                res.status(401).json({ success: false, message: 'Invalid password' });
            }
        } else {
            res.status(404).json({ success: false, message: 'User not found or role mismatch' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

app.get('/api/records', async (req: Request, res: Response) => {
    const userIdParam = req.query.userId as string;
    if (!userIdParam) {
        return res.status(400).json({ message: 'User ID required' });
    }

    const userId = parseInt(userIdParam, 10);

    try {
        const userRecords = await RecordModel.find({ userId: userId });
        res.json(userRecords);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching records' });
    }
});

app.get('/api/users', async (req: Request, res: Response) => {
    const delayParam = req.query.delay;
    const delay = typeof delayParam === 'string' ? parseInt(delayParam, 10) : 0;

    if (delay > 0) {
        await applyDelay(delay);
    }

    try {
        const users = await UserModel.find({});
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching users' });
    }
});

app.post('/api/users', async (req: Request, res: Response) => {
    const userData = req.body;

    try {
        const lastUser = await UserModel.findOne().sort({ id: -1 });
        const newId = lastUser ? lastUser.id + 1 : 1;

        const newUser = new UserModel({
            ...userData,
            id: newId
        });

        await newUser.save();
        res.json({ success: true, user: newUser });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error adding user', error: err });
    }
});

app.put('/api/users/:id', async (req: Request, res: Response) => {
    const { id: idParam } = req.params;
    const idStr = Array.isArray(idParam) ? idParam[0] : idParam;

    if (!idStr) {
        res.status(400).json({ success: false, message: 'ID required' });
        return;
    }
    const id = parseInt(idStr, 10);

    try {
        const updatedUser = await UserModel.findOneAndUpdate({ id: id }, req.body, { new: true });

        if (updatedUser) {
            res.json({ success: true, user: updatedUser });
        } else {
            res.status(404).json({ success: false, message: 'User not found' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error updating user' });
    }
});

app.delete('/api/users/:id', async (req: Request, res: Response) => {
    const { id: idParam } = req.params;
    const idStr = Array.isArray(idParam) ? idParam[0] : idParam;

    if (!idStr) {
        res.status(400).json({ success: false, message: 'ID required' });
        return;
    }
    const id = parseInt(idStr, 10);

    try {
        const result = await UserModel.findOneAndDelete({ id: id });

        if (result) {
            res.json({ success: true, message: 'User deleted' });
        } else {
            res.status(404).json({ success: false, message: 'User not found' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error deleting user' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
