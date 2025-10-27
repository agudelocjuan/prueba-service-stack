import { SystemError } from './index';
import { KindError } from '../enum';

export class StrategyError extends SystemError {
  constructor(name: string, key: string) {
    super(`Cant find key [${key}] into strategy [${name}]`);
    this.code = 'system/strategy-not-supported-error';
    this.name = 'StrategyError';
    this.kind = KindError.SYSTEM;
  }
}
