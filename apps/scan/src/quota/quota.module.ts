import { UserMiddleware } from "@app/auth";
import { forwardRef, MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { QuotaController, QuotaEventsController } from "@scan/quota/controllers";
import { QuotaEventsService } from "@scan/quota/services/quota-events.service";
import { QuotaService } from './services';
import { QuotaRepository } from './repositories';
import { ScanModule } from '@scan/scan/scan.module';

@Module({
  imports: [
    forwardRef(() => ScanModule),
  ],
  controllers: [QuotaController, QuotaEventsController],
  providers: [
    QuotaService,
    QuotaEventsService,
    QuotaRepository,
  ],
  exports: [QuotaService, QuotaRepository],
})
export class QuotaModule {
    configure(consumer: MiddlewareConsumer) {
        consumer
            .apply(UserMiddleware)
            .forRoutes(
                { path: 'quota', method: RequestMethod.POST },
            );
    }
}




