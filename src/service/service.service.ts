import { Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { SailscallsService } from 'src/sailscallsClientService/sailscallsClient.service';
import { KeyringData } from 'src/keyring/dto/keyring.dto';
import type { KeyringPair } from '@polkadot/keyring/types'
import { ZERO_ADDRESS } from 'sails-js';
@Injectable()
export class ServiceService {
    constructor(private sailsCallsService: SailscallsService) {}
    async addadminCall(signerData: KeyringData, funcArguments: any[]) {
        const sailscallsInstance = this.sailsCallsService.sailsInstance();
        try {
            await this.sailsCallsService.checkVoucher(
                signerData.keyringAddress,
                signerData.keyringVoucherId
            );
        } catch (e) {
            throw new UnauthorizedException('Voucher is not set for user: ', JSON.stringify(e));
        }
        let signer: KeyringPair;
        try {
            signer = sailscallsInstance.unlockKeyringPair(
                signerData.lockedKeyringData,
                signerData.password
            );
        } catch(e) {
            throw new UnauthorizedException();
        }
        try {
            const response = await sailscallsInstance.command({
                serviceName: 'Service',
                methodName: 'AddAdmin',
                signerData: signer,
                voucherId: signerData.keyringVoucherId,
                callArguments: [
                    signerData.keyringAddress,
                    ...funcArguments
                ],
            });
            return {
                message: 'addadmin command call',
                contractMessage: response
            }
        } catch (e) {
            const error = e as Error;
            throw new InternalServerErrorException({
                message: 'Error sending message',
                sailsCallsError: error.message
            });
        }
    }
    async addnewnftCall(signerData: KeyringData, funcArguments: any[]) {
        const sailscallsInstance = this.sailsCallsService.sailsInstance();
        try {
            await this.sailsCallsService.checkVoucher(
                signerData.keyringAddress,
                signerData.keyringVoucherId
            );
        } catch (e) {
            throw new UnauthorizedException('Voucher is not set for user: ', JSON.stringify(e));
        }
        let signer: KeyringPair;
        try {
            signer = sailscallsInstance.unlockKeyringPair(
                signerData.lockedKeyringData,
                signerData.password
            );
        } catch(e) {
            throw new UnauthorizedException();
        }
        try {
            const response = await sailscallsInstance.command({
                serviceName: 'Service',
                methodName: 'AddNewNft',
                signerData: signer,
                voucherId: signerData.keyringVoucherId,
                callArguments: [
                    signerData.keyringAddress,
                    ...funcArguments
                ],
            });
            return {
                message: 'addnewnft command call',
                contractMessage: response
            }
        } catch (e) {
            const error = e as Error;
            throw new InternalServerErrorException({
                message: 'Error sending message',
                sailsCallsError: error.message
            });
        }
    }
    async deleteadminCall(signerData: KeyringData, funcArguments: any[]) {
        const sailscallsInstance = this.sailsCallsService.sailsInstance();
        try {
            await this.sailsCallsService.checkVoucher(
                signerData.keyringAddress,
                signerData.keyringVoucherId
            );
        } catch (e) {
            throw new UnauthorizedException('Voucher is not set for user: ', JSON.stringify(e));
        }
        let signer: KeyringPair;
        try {
            signer = sailscallsInstance.unlockKeyringPair(
                signerData.lockedKeyringData,
                signerData.password
            );
        } catch(e) {
            throw new UnauthorizedException();
        }
        try {
            const response = await sailscallsInstance.command({
                serviceName: 'Service',
                methodName: 'DeleteAdmin',
                signerData: signer,
                voucherId: signerData.keyringVoucherId,
                callArguments: [
                    signerData.keyringAddress,
                    ...funcArguments
                ],
            });
            return {
                message: 'deleteadmin command call',
                contractMessage: response
            }
        } catch (e) {
            const error = e as Error;
            throw new InternalServerErrorException({
                message: 'Error sending message',
                sailsCallsError: error.message
            });
        }
    }
    async finishrunCall(signerData: KeyringData, funcArguments: any[]) {
        const sailscallsInstance = this.sailsCallsService.sailsInstance();
        try {
            await this.sailsCallsService.checkVoucher(
                signerData.keyringAddress,
                signerData.keyringVoucherId
            );
        } catch (e) {
            throw new UnauthorizedException('Voucher is not set for user: ', JSON.stringify(e));
        }
        let signer: KeyringPair;
        try {
            signer = sailscallsInstance.unlockKeyringPair(
                signerData.lockedKeyringData,
                signerData.password
            );
        } catch(e) {
            throw new UnauthorizedException();
        }
        try {
            console.log("FINISH RUN CON SAIIILS")
            const sailsInstance = sailscallsInstance.sailsInstanceOfContract();
            
            const transaction = await sailsInstance 
                .services
                .Service
                .functions
                .FinishRun(ZERO_ADDRESS, ...funcArguments)
                .withAccount(signer)
                .withVoucher(signerData.keyringVoucherId)
                .calculateGas(true, 10);

            const { blockHash, response } = await transaction.signAndSend();

            console.log(`Block hash: ${blockHash}`);

            // try {
            //     const contractResponse = await response();
            //     resolve(contractResponse);
            // } catch (e) {
            //     reject(e);
            // }

            // const response = await sailscallsInstance.command({
            //     serviceName: 'Service',
            //     methodName: 'FinishRun',
            //     signerData: signer,
            //     voucherId: signerData.keyringVoucherId,
            //     callArguments: [
            //         signerData.keyringAddress,
            //         ...funcArguments
            //     ],
            //     gasLimit: {
            //         extraGasInCalculatedGasFees: 50
            //     }
            // });
            return {
                message: 'finishrun command call',
                contractMessage: await response()
            };
        } catch (e) {
            console.log(e);
            const error = e as Error;
            throw new InternalServerErrorException({
                message: 'Error sending message',
                sailsCallsError: error.message
            });
        }
    }
    async finishruntestCall(signerData: KeyringData, funcArguments: any[]) {
        const sailscallsInstance = this.sailsCallsService.sailsInstance();
        try {
            await this.sailsCallsService.checkVoucher(
                signerData.keyringAddress,
                signerData.keyringVoucherId
            );
        } catch (e) {
            throw new UnauthorizedException('Voucher is not set for user: ', JSON.stringify(e));
        }
        let signer: KeyringPair;
        try {
            signer = sailscallsInstance.unlockKeyringPair(
                signerData.lockedKeyringData,
                signerData.password
            );
        } catch(e) {
            throw new UnauthorizedException();
        }
        try {
            const response = await sailscallsInstance.command({
                serviceName: 'Service',
                methodName: 'FinishRunTest',
                signerData: signer,
                voucherId: signerData.keyringVoucherId,
                callArguments: [
                    signerData.keyringAddress,
                    ...funcArguments
                ],
                gasLimit: {
                    extraGasInCalculatedGasFees: 50
                }
            });
            return {
                message: 'finishruntest command call',
                contractMessage: response
            }
        } catch (e) {
            console.log(e);
            const error = e as Error;
            throw new InternalServerErrorException({
                message: 'Error sending message',
                sailsCallsError: error.message
            });
        }
    }
    async setvnftcontractaddressCall(signerData: KeyringData, funcArguments: any[]) {
        const sailscallsInstance = this.sailsCallsService.sailsInstance();
        try {
            await this.sailsCallsService.checkVoucher(
                signerData.keyringAddress,
                signerData.keyringVoucherId
            );
        } catch (e) {
            throw new UnauthorizedException('Voucher is not set for user: ', JSON.stringify(e));
        }
        let signer: KeyringPair;
        try {
            signer = sailscallsInstance.unlockKeyringPair(
                signerData.lockedKeyringData,
                signerData.password
            );
        } catch(e) {
            throw new UnauthorizedException();
        }
        try {
            const response = await sailscallsInstance.command({
                serviceName: 'Service',
                methodName: 'SetVnftContractAddress',
                signerData: signer,
                voucherId: signerData.keyringVoucherId,
                callArguments: [
                    signerData.keyringAddress,
                    ...funcArguments
                ],
                gasLimit: {
                    extraGasInCalculatedGasFees: 10
                }
            });
            return {
                message: 'setvnftcontractaddress command call',
                contractMessage: response
            }
        } catch (e) {
            const error = e as Error;
            throw new InternalServerErrorException({
                message: 'Error sending message',
                sailsCallsError: error.message
            });
        }
    }
    async startrunCall(signerData: KeyringData, funcArguments: any[]) {
        const sailscallsInstance = this.sailsCallsService.sailsInstance();
        try {
            await this.sailsCallsService.checkVoucher(
                signerData.keyringAddress,
                signerData.keyringVoucherId
            );
        } catch (e) {
            throw new UnauthorizedException('Voucher is not set for user: ', JSON.stringify(e));
        }
        let signer: KeyringPair;
        try {
            signer = sailscallsInstance.unlockKeyringPair(
                signerData.lockedKeyringData,
                signerData.password
            );
        } catch(e) {
            throw new UnauthorizedException();
        }
        try {
            const response = await sailscallsInstance.command({
                serviceName: 'Service',
                methodName: 'StartRun',
                signerData: signer,
                voucherId: signerData.keyringVoucherId,
                callArguments: [
                    signerData.keyringAddress,
                    ...funcArguments
                ],
                gasLimit: {
                    extraGasInCalculatedGasFees: 15
                }
            });
            return {
                message: 'startrun command call',
                contractMessage: response
            }
        } catch (e) {
            const error = e as Error;
            throw new InternalServerErrorException({
                message: 'Error sending message',
                sailsCallsError: error.message
            });
        }
    }
    async nftsfromuserCall(funcArguments: any[]) {
        try {
            const response = await this.sailsCallsService.query()({
                serviceName: 'Service',
                methodName: 'NftsFromUser',
                callArguments: [
                    ...funcArguments,
                ],
            });
            return {
                message: 'nftsfromuser query call',
                contractMessage: response
            }
        } catch(e) {
            throw new InternalServerErrorException('Error getting state');
        }
    }
    async nftsselectedbyuserCall(funcArguments: any[]) {
        try {
            const response = await this.sailsCallsService.query()({
                serviceName: 'Service',
                methodName: 'NftsSelectedByUser',
                callArguments: [
                    ...funcArguments,
                ],
            });
            return {
                message: 'nftsselectedbyuser query call',
                contractMessage: response
            }
        } catch(e) {
            throw new InternalServerErrorException('Error getting state');
        }
    }
    async queryadminsCall() {
        try {
            const response = await this.sailsCallsService.query()({
                serviceName: 'Service',
                methodName: 'QueryAdmins',
            });
            return {
                message: 'queryadmins query call',
                contractMessage: response
            }
        } catch(e) {
            throw new InternalServerErrorException('Error getting state');
        }
    }
    async usernftsselectedCall(funcArguments: any[]) {
        try {
            const response = await this.sailsCallsService.query()({
                serviceName: 'Service',
                methodName: 'UserNftsSelected',
                callArguments: [
                    ...funcArguments,
                ],
            });
            return {
                message: 'usernftsselected query call',
                contractMessage: response
            }
        } catch(e) {
            throw new InternalServerErrorException('Error getting state');
        }
    }
}