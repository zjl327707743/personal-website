import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { PrismaModule } from "../prisma/prisma.module";
import { AdminController } from "./controllers/admin.controller";
import { AuthController } from "./controllers/auth.controller";
import { PublicController } from "./controllers/public.controller";
import { ContentService } from "./services/content.service";
import { RateLimitService } from "./services/rate-limit.service";
import { ResponseService } from "./services/response.service";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET ?? "dev_jwt_secret_key_please_change_in_production",
      signOptions: { expiresIn: Number(process.env.JWT_ACCESS_EXPIRY_SECONDS ?? 900) },
    }),
  ],
  controllers: [AuthController, PublicController, AdminController],
  providers: [ContentService, RateLimitService, ResponseService],
})
export class AppModule {}
