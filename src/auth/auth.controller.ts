import { Body, Controller, HttpCode, HttpStatus, ParseIntPipe, Post, Req } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthDto } from "./dto";




@Controller('auth')
export class AuthController{
    constructor(private authService: AuthService) {}
    // auth/login
    @HttpCode(HttpStatus.OK)
    @Post('login')
    login(@Body() dto: AuthDto) {
        return this.authService.login(dto);
    }
    // auth/signup
    @Post('signup')
    // signup(@Req() req: Request) {
    signup(@Body() dto: AuthDto) {
    // signup(@Body('email') email: string, @Body('password', ParseIntPipe) password: string) {
        // console.log(req.body);
        console.log({dto, });
        return this.authService.signup(dto);
    }
}