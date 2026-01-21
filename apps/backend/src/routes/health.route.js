import express from 'express'

const router = express.Router();
import { authenticate } from '../middlewares/auth.middleware.js';

 router.get('/',(req,res)=>{
   res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: Date.now()
  });
})

router.get('/secure', authenticate, (req, res) => {
  res.json({ user: req.user });
});

export default router;