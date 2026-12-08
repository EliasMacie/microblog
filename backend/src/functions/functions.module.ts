import { Module } from '@nestjs/common';
import { Global } from '@nestjs/common';
import { GetUserId } from './services/getUserId';

@Global()
@Module({
    providers: [GetUserId],
    exports: [GetUserId]
})
export class FunctionsModule {}