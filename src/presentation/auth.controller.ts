import { Controller, All, Req, Res, Inject } from '@nestjs/common';
import { BETTER_AUTH } from '../infrastructure/auth/auth.module';
import { TriggerAuth } from 'better-auth'; // Or appropriate type
import { Request, Response } from 'express';

@Controller('api/auth')
export class AuthController {
    constructor(@Inject(BETTER_AUTH) private readonly auth: any) { }

    @All('*')
    async handleAuth(@Req() req: Request, @Res() res: Response) {
        return this.auth.handler(req, res);
    }
}
