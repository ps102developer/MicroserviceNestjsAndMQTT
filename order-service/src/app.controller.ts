import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AppController {

  @MessagePattern('get_orders')
  getOrders() {
    console.log('MQTT message received: get_orders');

    return [
      {
        id: 1,
        product: 'Laptop',
        price: 60000,
        status: 'PLACED',
      },
      {
        id: 2,
        product: 'Mobile',
        price: 25000,
        status: 'SHIPPED',
      },
    ];
  }
}
