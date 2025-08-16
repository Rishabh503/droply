import { drizzle } from 'drizzle-orm/neon-http';
import {neon} from "@neondatabase/serverless"
import * as schema from "./schema"

// for raw sql quries
 const sql = drizzle(process.env.DATABASE_URL!);
//throyfgh orm
 export const db=drizzle(sql,{schema})

 export {sql}
