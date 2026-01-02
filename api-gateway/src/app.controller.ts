import { Controller, Get, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller()
export class AppController {
  constructor(
    @Inject('MQTT_SERVICE') private readonly client: ClientProxy,
  ) {}

  @Get('users')
  getUsers() {
    return firstValueFrom(this.client.send('get_users', {}));
  }

  @Get('orders')
  getOrders() {
    return firstValueFrom(this.client.send('get_orders', {}));
  }

  @Get('payments')
  getPayments() {
    return firstValueFrom(this.client.send('get_payments', {}));
  }
}
