import { evento } from "./evento";
import { menu } from "./menu";
import { news } from "./news";
import { offerta } from "./offerta";
import { sistemazione } from "./sistemazione";
import { sito } from "./sito";

export const schemaTypes = [sito, sistemazione, offerta, news, evento, menu];
export const SINGLETONS = ["sito", "menu"];
