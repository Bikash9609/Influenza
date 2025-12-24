import { NextFunction, Request, Response } from 'express';
import { HttpException } from '@exceptions/HttpException';
import { logger } from '@utils/logger';
import * as config from '@config';

const errorMiddleware = (
  error: HttpException,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const status: number = error.status || 500;
  const message: string = error.message || 'Something went wrong';

  if (config.NODE_ENV === 'development') {
    console.log(error);
  }
  logger.error(
    `[${req.method}] ${req.path} >> StatusCode:: ${status}, Message:: ${message}`,
    { req, error },
  );
  res.status(status).json({ message });
};

process.on('uncaughtException', error => {
  console.log(error);
});

export default errorMiddleware;
