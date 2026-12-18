import { NestFactory } from '@nestjs/core';
import { RequestsModule } from './modules/requests/requests.module';

async function bootstrap() {
  const app = await NestFactory.create(RequestsModule);
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Server is running on http://localhost:${port}`);
}
bootstrap();
