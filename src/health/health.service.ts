import {
  Inject,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { DB } from '../database/database.module.js';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { sql } from 'drizzle-orm';

@Injectable()
export class HealthService {
  constructor(@Inject(DB) private readonly db: NodePgDatabase) {}
  async check() {
    try {
      await this.db.execute(sql`select 1`);
      return {
        status: 'ok',
        db: 'up',
      };
    } catch (error) {
      throw new ServiceUnavailableException({ status: 'error', db: 'down' });
    }
  }
}
