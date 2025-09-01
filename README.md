# Nestestjs server

The nestjs server contains a `.env` file where you can find the jwt secrets key and the port.

To install all dependencies, use:

```bash
pnpm i
```

To run the server in development mode, use

```bash
pnpm run start:dev
```

## Server structure

### Modules:

- auth: this module contains all the login to register, login and manage the jwt tokens from the users, it contains some to protect all the apis 
  that need verification from the user.
- keyring: this module handles all the keyring methos from the keyring service in the contract, it creates all the user wallets, handles the keyring
  data, etc.

### Services:

- sailscallsService: this service gives the instance of SailsCalls, it helps you to send messages, queries, handle the vouchers and keyring accounts,
  you can use this service in all your module if you need to send messages to your contract.


### Nestjs url
Following are the available url for nestjs server based on the provided idl:
- Url for AddAdmin command in service Service: *https://localhost:3001/service/command/addadmin*
- Url for AddNewNft command in service Service: *https://localhost:3001/service/command/addnewnft*
- Url for DeleteAdmin command in service Service: *https://localhost:3001/service/command/deleteadmin*
- Url for FinishRun command in service Service: *https://localhost:3001/service/command/finishrun*
- Url for FinishRunTest command in service Service: *https://localhost:3001/service/command/finishruntest*
- Url for SetVnftContractAddress command in service Service: *https://localhost:3001/service/command/setvnftcontractaddress*
- Url for StartRun command in service Service: *https://localhost:3001/service/command/startrun*
- Url for NftsFromUser query in service Service: *https://localhost:3001/service/query/nftsfromuser*
- Url for NftsSelectedByUser query in service Service: *https://localhost:3001/service/query/nftsselectedbyuser*
- Url for QueryAdmins query in service Service: *https://localhost:3001/service/query/queryadmins*
- Url for UserNftsSelected query in service Service: *https://localhost:3001/service/query/usernftsselected*
### Signless calls:
1. User register: http://localhost:8000/auth/register

    You need to send the next json data to the server with the user info:
  ```javascript
  {
    "username": "username",
    "password": "user_password"
  {
  ```
2. User login: http://localhost:8000/auth/login

    You need to send the next json data to the server with the user info, in this call the server will set cookies with the user account:
  ```javascript
  {
    "username": "username",
    "password": "user_password"
  {
  ```
3. User session refresh: http://localhost:8000/auth/refresh

    This call will refresh the user JWT tokens to still send messages.

<p align="center">
    <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
</p>