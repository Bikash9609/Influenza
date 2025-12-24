import { Response, Router } from 'express';

const router = Router();

router.get('/', (req, res: Response) =>
  res.send('<h1>You have reached the moon! Enjoy...</h1>'),
);

export default router;
