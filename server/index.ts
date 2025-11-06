import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { pool } from './config/database'; // ← ここ重要！

dotenv.config();

const app = express();
const PORT = 3000;

// ミドルウェア
app.use(cors());
app.use(express.json());

// -------------------------------
// 📦 Todo一覧取得API
// -------------------------------
app.get('/api/todos', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM todos ORDER BY id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('❌ データ取得エラー:', error);
    res.status(500).json({ error: 'データの取得に失敗しました' });
  }
});

// -------------------------------
// ✅ サーバー起動
// -------------------------------
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
