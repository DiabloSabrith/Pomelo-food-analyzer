import { PingContract } from "@app/kafka";
import { Controller, Get, Inject } from '@nestjs/common';
import { ClientKafka, MessagePattern } from "@nestjs/microservices";
import { firstValueFrom } from "rxjs";

@Controller()
export class AppController {
    constructor(
        @Inject('KAFKA_SERVICE') private readonly kafkaService: ClientKafka,
    ) {
    }

    @Get()
    getHello() {
        return `Hi! It's Api-gateway microservice`;
    }

    @MessagePattern(PingContract.getTopic('api-gateway'))
    async handlePing(data: PingContract.Request) {
        return {
            status     : 'up',
            service    : data.serviceName,
            requestTime: Date.now() - data.startTime + 'ms'
        };
    }

    @Get('/kafka-status')
    kafkaStatus() {
        return firstValueFrom(this.kafkaService.status);
    }

    // @Get("pytest")
    // pytest() {
    //     this.kafkaService.emit<void, ScanPhotoSubmitted.Payload>(ScanPhotoSubmitted.topic, {
    //         type    : ScanType.FOOD,
    //         scanId  : '123',
    //         photoUrl: 'https://cdn-irec.r-99.com/sites/default/files/imagecache/copyright/user-images/81829/x5R8ArElB9DgNb8Viiw.jpg'
    //     })
    // }

    // @EventPattern(ScanStatusChanged.topic)
    // async pytestStatuses(data: ScanStatusChanged.Payload) {
    //     console.log("Pytest, received data in api-gateway: ", data)
    // }
    //
    // @EventPattern(IngredientsRecognitionRecognized.topic)
    // async pytestResult(data: IngredientsRecognitionRecognized.Payload) {
    //     console.log("Pytest, received data in api-gateway: ", data)
    // }
}

