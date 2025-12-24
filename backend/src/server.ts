import App from '@/app';

import validateEnv from '@utils/validateEnv';

import HomeRouter from '@routes/index';
import { Routes } from './interfaces/routes.interface';

validateEnv();

const routes: Routes[] = [{ path: '', router: HomeRouter }];

const app = new App(routes);

app.listen();
