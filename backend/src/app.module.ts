import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RegisterModule } from './auth/register/register.module';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { PostModule } from './post/post.module';
import { UserModule } from './user/user.module';
import { CommentModule } from './comment/comment.module';
import { PerfilModule } from './perfil/perfil.module';
import { FunctionsModule } from './functions/functions.module';

@Module({
  imports: [
    RegisterModule,
    DatabaseModule,
    AuthModule,
    PostModule,
    CommentModule,
    UserModule,
    PerfilModule,
    FunctionsModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '../.env',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

