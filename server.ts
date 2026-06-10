import app from './src/app.js';   // .js extension required for NodeNext
import { envConfig } from './src/env.js';

app.listen(envConfig.PORT, () => {
  console.log(`API Gateway running on port ${envConfig.PORT}`);
  console.log(`Environment: ${envConfig.NODE_ENV}`);
});