import { forwardRef, Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { QuotaEventsController } from "@scan/quota/controllers/quota-events.controller";
import { QuotaService } from './services';
import { QuotaRepository } from './repositories';
import { QuotaController } from './controllers';
import { ScanModule } from '@scan/scan/scan.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    forwardRef(() => ScanModule),
  ],
  controllers: [QuotaController, QuotaEventsController],
  providers: [
    QuotaService,
    QuotaRepository,
  ],
  exports: [QuotaService, QuotaRepository],
})
export class QuotaModule {}



