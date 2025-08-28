import { AuthGuard } from "@nestjs/passport";

export class JwtGuard extends AuthGuard('jwtsssss') {
    constructor() {
        super();
    }
}