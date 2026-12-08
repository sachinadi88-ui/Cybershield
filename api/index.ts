import { createApiApp } from '../server/app.js';

const app = createApiApp({ mountRootFallback: true });

export default app;
