import { ConflictException, Injectable, InternalServerErrorException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import * as argon from 'argon2';
import { AuthDto } from "./dto";
import { PrismaClientKnownRequestError } from "generated/prisma/runtime/library";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService, private jwt: JwtService) {}
    async signToken(
        userId: number,
        email: string,
    ): Promise<{access_token: string}> {
        const payload = { sub: userId, email };
        const secret = process.env.JWT_SECRET;
        const token = await this.jwt.signAsync(
            payload,
            { expiresIn: '1h', secret }
        );
        return {
            access_token: token,
        };
    }
    async login(dto: AuthDto) {
        // find the email of user
        const user = await this.prisma.user.findUnique({
            where: {
                email: dto.email
            },
        });
        if (!user) throw new ConflictException('Invalid credentials');

        // compare password
        const isMatch = await argon.verify(user.hash, dto.password);
        if (!isMatch) throw new ConflictException('Invalid credentials');

        // send back user

        // const token = await this.jwt.signAsync({ userId: user.id, email: user.email });
        const token = await this.signToken(user.id, user.email);
        return token;
    }

    async signup(dto: AuthDto) {
        // Hash password
        const hash = await argon.hash(dto.password);
        try {
            const user = await this.prisma.user.create({
                data: {
                    email: dto.email,
                    hash
                },
                select: {
                    email: true,
                    id: true,
                    createdAt: true,
                }
            });
            return user;
        } catch (error) {
            if(error instanceof PrismaClientKnownRequestError) {
                if(error.code === 'P2002') {
                    throw new ConflictException('Email already in use');
                }
            }
            throw new InternalServerErrorException('Error creating user');
        }

        // save the user in db
        // return the saved user
    }

}