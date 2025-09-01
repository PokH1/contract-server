
// Como se debe de madnar los datos
// {
//   "refreshToken": "<tu_refresh_token>"
// }


import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class RefreshJwtGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractTokenFromBody(request);

    if (!token) {
      throw new UnauthorizedException('Refresh token not found in body');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.jwtRefreshTokenKey,
      });

      request['user'] = payload;
    } catch (e) {
      console.log(e);
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    return true;
  }

  private extractTokenFromBody(request: Request): string | undefined {
    return request.body?.refreshToken;
  }
}




// import {
//   CanActivate,
//   ExecutionContext,
//   Injectable,
//   UnauthorizedException,
// } from '@nestjs/common';
// import { JwtService } from '@nestjs/jwt';
// import { Request } from 'express';

// @Injectable()
// export class RefreshJwtGuard implements CanActivate {
//   constructor(private jwtService: JwtService) {}

//   async canActivate(context: ExecutionContext): Promise<boolean> {
//     const request = context.switchToHttp().getRequest();
//     const token = this.extractTokenFromCookie(request);

//     if (!token) throw new UnauthorizedException();

//     try {
//       const payload = await this.jwtService.verifyAsync(token, {
//         secret: process.env.jwtRefreshTokenKey,
//       });
      
//       request['user'] = payload;
//     } catch {
//       throw new UnauthorizedException();
//     }

//     return true;
//   }

//   private extractTokenFromCookie(request: Request) {
//     // const [type, token] = request.headers.authorization?.split(' ') ?? [];
//     // return type === 'Refresh' ? token : undefined;

//     return request.cookies.varaRefreshToken;
//   }
// }
