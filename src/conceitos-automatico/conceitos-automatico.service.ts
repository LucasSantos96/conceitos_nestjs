import { Injectable } from '@nestjs/common';

@Injectable()
export class ConceitosAutomaticoService {
  solucionaHome(): string {
    return 'solucionado service automatico';
  }
}
