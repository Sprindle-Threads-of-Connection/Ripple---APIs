import { pool } from "../config/db.js";

export const createRipple = async (req, res) => {
    const { user_id, content, media_url } = req.body;
    try{
        await pool.query(
            "INSERT INTO posts (user_id, content, media_url, created_at) VALUES (?, ?, ?, NOW())", [user_id, content, media_url || null]
        )

        res.status(200).json({
            success: true,
            message: "Ripple Created Successfully"
        })
    } catch(err){
        console.log(err);
        res.status(500).json({
            success: false,
            message: "An Error occurred"
        })
    }
}

export const getRipple = async (req, res) => {
    try{
        const [rows] = await pool.query(
            `SELECT p.*, u.username, u.profile_image_url,
                (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.post_id) as like_count,
                (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.post_id) as comment_count
            FROM posts p
            JOIN users u ON p.user_id = u.user_id
            WHERE p.created_at >= NOW() - INTERVAL 24 HOUR
            ORDER BY p.created_at DESC`
        )
        res.json(rows)
    } catch(err){
        res.status(500).json({message: "Error fetching all the ripples"})
    }
}

export const getUserRipples = async (req, res) => {
  const { user_id } = req.query;
  try {
    const [rows] = await pool.query(
      `SELECT p.*, 
              (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.post_id) as like_count,
              (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.post_id) as comment_count
       FROM posts p
       WHERE user_id=? 
       ORDER BY created_at DESC`,
      [user_id]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const likeRipple = async (req, res) => {
    const { user_id, post_id } = req.body;
    try {
        const [rows] = await pool.query("SELECT * FROM likes WHERE user_id=? AND post_id=?", [user_id, post_id]);
        if (rows.length > 0) {
            await pool.query("DELETE FROM likes WHERE user_id=? AND post_id=?", [user_id, post_id]);
            return res.json({ message: "Ripple unliked" });
        }

        await pool.query("INSERT INTO likes (user_id, post_id, liked_at) VALUES (?, ?, NOW())", [user_id, post_id]);
        res.json({ message: "Ripple liked" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const commentRipple = async (req, res) => {
    const { user_id, post_id, content } = req.body;
    try {
        await pool.query(
        "INSERT INTO comments (user_id, post_id, content, created_at) VALUES (?, ?, ?, NOW())",
        [user_id, post_id, content]
        );
        res.json({ message: "Comment added" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const getComments = async (req, res) => {
  const { post_id } = req.query;
  try {
    const [rows] = await pool.query(
      `SELECT c.*, u.username, u.profile_image_url 
       FROM comments c 
       JOIN users u ON c.user_id=u.user_id 
       WHERE c.post_id=? 
       ORDER BY c.created_at ASC`,
      [post_id]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};