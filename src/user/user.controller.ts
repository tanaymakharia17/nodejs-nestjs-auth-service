import { Controller, Get, UseGuards } from '@nestjs/common';
import type { User } from '@prisma/client';
import { GetUser } from 'src/auth/decorator';
import { JwtGuard } from 'src/auth/guard';
@UseGuards(JwtGuard) // this will apply this guard to all pis of users
@Controller('users')
export class UserController {

    // @UseGuards(JwtGuard) api level
    @Get('me')
    // getMe(@Req() req: Request) {
    getMe(@GetUser() user: User, @GetUser('email') userEmail: string) {
        console.log({ userEmail });
        return user;
        // console.log(req);
        // return req.user;
    }

}
