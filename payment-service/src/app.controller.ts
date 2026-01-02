import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AppController {

  @MessagePattern('get_payments')
  getPayments() {
    console.log('MQTT message received: get_payments');

    return [
      {
        id: 1,
        orderId: 1,
        amount: 60000,
        status: 'SUCCESS',
      },
      {
        id: 2,
        orderId: 2,
        amount: 25000,
        status: 'PENDING',
      },
    ];
  }
}
