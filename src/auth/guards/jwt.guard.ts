
// Como debe de mandar la peticion en authorization
// {
//   "accessToken": "<tu_access_token>"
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
export class JwtGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractTokenFromBody(request);

    if (!token) {
      throw new UnauthorizedException('Access token not found in body');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.jwtSecretKey,
      });

      if (!request.body) request.body = {};
      request.body['user'] = payload;
    } catch (e) {
      console.log(e);
      throw new UnauthorizedException('Invalid or expired access token');
    }

    return true;
  }

  private extractTokenFromBody(request: Request): string | undefined {
    return request.body?.accessToken;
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
// export class JwtGuard implements CanActivate {
//   constructor(private jwtService: JwtService) {}
//   async canActivate(context: ExecutionContext): Promise<boolean> {
//     const request = context.switchToHttp().getRequest<Request>();
//     const token = this.extractTokenFromCookie(request);
//     console.log(token);
//     if (!token) throw new UnauthorizedException();

//     try {
//       const payload = await this.jwtService.verifyAsync(token, {
//         secret: process.env.jwtSecretKey,
//       });

//       if (!request.body) request.body = {};

//       request.body['user'] = payload;
//     } catch(e) {
//       console.log(e);
//       throw new UnauthorizedException();
//     }

//     return true;
//   }

//   private extractTokenFromCookie(request: Request) {
//     return request.cookies.varaAccessToken;
//   }
// }
