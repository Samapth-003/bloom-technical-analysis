import { serve } from "./shared/bloom-service.js";
import * as rules from "./src/index.js";

await serve({ root: import.meta.dirname, rules });
