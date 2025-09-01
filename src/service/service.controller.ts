import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ServiceService } from './service.service';
import { JwtGuard } from 'src/auth/guards/jwt.guard';
@Controller('service')
export class ServiceController {
    constructor(private serviceService: ServiceService) {}
    @UseGuards(JwtGuard)
    @Post('command/addadmin')
    async addadmin(@Body() data: any) {
        return this.serviceService.addadminCall(data.user.sub, data.callArguments);
    }
    @UseGuards(JwtGuard)
    @Post('command/addnewnft')
    async addnewnft(@Body() data: any) {
        return this.serviceService.addnewnftCall(data.user.sub, data.callArguments);
    }
    @UseGuards(JwtGuard)
    @Post('command/deleteadmin')
    async deleteadmin(@Body() data: any) {
        return this.serviceService.deleteadminCall(data.user.sub, data.callArguments);
    }
    @UseGuards(JwtGuard)
    @Post('command/finishrun')
    async finishrun(@Body() data: any) {
        return this.serviceService.finishrunCall(data.user.sub, data.callArguments);
    }
    @UseGuards(JwtGuard)
    @Post('command/finishruntest')
    async finishruntest(@Body() data: any) {
        return this.serviceService.finishruntestCall(data.user.sub, data.callArguments);
    }
    @UseGuards(JwtGuard)
    @Post('command/setvnftcontractaddress')
    async setvnftcontractaddress(@Body() data: any) {
        return this.serviceService.setvnftcontractaddressCall(data.user.sub, data.callArguments);
    }
    @UseGuards(JwtGuard)
    @Post('command/startrun')
    async startrun(@Body() data: any) {
        return this.serviceService.startrunCall(data.user.sub, data.callArguments);
    }
    @Post('query/nftsfromuser')
    async nftsfromuser(@Body() data: any) {
        console.log(data);
        return this.serviceService.nftsfromuserCall(data.callArguments);
    }
    @Post('query/nftsselectedbyuser')
    async nftsselectedbyuser(@Body() data: any) {
        return this.serviceService.nftsselectedbyuserCall(data.callArguments);
    }
    @Get('query/queryadmins')
    async queryadmins() {
        return this.serviceService.queryadminsCall();
    }
    @Get('query/usernftsselected')
    async usernftsselected(@Body() data: any) {
        return this.serviceService.usernftsselectedCall(data.callArguments);
    }
}