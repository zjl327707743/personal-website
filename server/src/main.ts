import "reflect-metadata";
import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import helmet from "helmet";
import { AppModule } from "./modules/app.module";
import { AllExceptionsFilter } from "./modules/filters/all-exceptions.filter";

async function bootstrap() {
  // Fail fast if JWT_SECRET is not configured
  if (!process.env.JWT_SECRET) {
    console.error("FATAL: JWT_SECRET environment variable is required");
    process.exit(1);
  }

  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  // Trust the first proxy hop (Nginx) so req.ip reflects the real client IP
  const expressApp = app.getHttpAdapter().getInstance();
  expressApp.set("trust proxy", 1);

  app.setGlobalPrefix("api");
  app.use(helmet());
  app.enableCors({
    origin: config.get("FRONTEND_URL") ?? "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
    maxAge: 86400,
  });
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidUnknownValues: true,
    }),
  );
  // Root redirect to API health
  expressApp.get("/", (_req: unknown, res: { redirect: (url: string) => void }) => {
    res.redirect("/api/public/health");
  });
  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3001);
}

void bootstrap();
