import { forwardRef, Module } from '@nestjs/common';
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
}
