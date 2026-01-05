import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from "@nestjs/common";
import { UsersService } from "../users/users.service";
import { JwtService } from "@nestjs/jwt";
import { MailService } from "../mail/mail.service";
import * as bcrypt from "bcrypt";
import * as crypto from "crypto";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findOne(email);
    if (user && (await bcrypt.compare(pass, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }
    const payload = {
      email: user.email,
      sub: user.id,
      role: user.role,
      name: user.name,
    };
    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }

  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersService.findOne(registerDto.email);
    if (existingUser) {
      throw new ConflictException("User already exists");
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const user = await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });

    const { password, ...result } = user;
    return result;
  }
  async forgotPassword(email: string) {
    const user = await this.usersService.findOne(email);
    if (!user) {
      // Don't reveal if user exists
      return {
        message:
          "If a user with this email exists, a password reset link has been sent.",
      };
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expiry = new Date();
    expiry.setHours(expiry.getHours() + 1); // 1 hour expiry

    await this.usersService.saveResetToken(user.id, token, expiry);

    // In a real app, send email here.
    // For now, log to console.
    console.log(`Password reset token for ${email}: ${token}`);
    console.log(
      `Reset link: http://localhost:3000/reset-password?token=${token}`,
    );

    return {
      message:
        "If a user with this email exists, a password reset link has been sent.",
    };
  }

  async resetPassword(token: string, newPass: string) {
    const user = await this.usersService.findByResetToken(token);
    if (!user) {
      throw new UnauthorizedException("Invalid or expired token");
    }

    const hashedPassword = await bcrypt.hash(newPass, 10);
    await this.usersService.updateUser(user.id, { password: newPass }); // updateUser handles hashing?
    // Wait, updateUser in UsersService ALREADY hashes the password if provided!
    // Let's check UsersService.updateUser again.
    // Yes: if (data.password) updateData.password = await bcrypt.hash(data.password, 10);
    // So I should pass the PLAIN password to updateUser.

    await this.usersService.clearResetToken(user.id);

    return { message: "Password has been reset successfully" };
  }
}
