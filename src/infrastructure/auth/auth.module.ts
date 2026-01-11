import { Module, Global } from '@nestjs/common';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { DatabaseModule, DRIZZLE } from '../database/database.module';
import * as schema from '../database/schema';
import { ConfigService } from '@nestjs/config';
import { AuthController } from '../../presentation/auth.controller';

export const BETTER_AUTH = 'BETTER_AUTH';

@Global()
@Module({
    imports: [DatabaseModule],
    controllers: [AuthController],
    providers: [
        {
            provide: BETTER_AUTH,
            inject: [DRIZZLE, ConfigService],
            useFactory: (drizzleClient: any, configService: ConfigService) => {
                return betterAuth({
                    database: drizzleAdapter(drizzleClient, {
                        provider: 'pg',
                        schema: schema,
                    }),
                    emailAndPassword: {
                        enabled: true,
                    },
                    socialProviders: {
                        google: {
                            clientId: configService.get('GOOGLE_CLIENT_ID')!,
                            clientSecret: configService.get('GOOGLE_CLIENT_SECRET')!,
                        },
                    },
                    user: {
                        additionalFields: {
                            // Add any custom fields here if needed
                        }
                    }
                });
            },
        },
    ],
    exports: [BETTER_AUTH],
})
export class AuthModule { }
