import { kovaConfig } from "./kova.config";
import { solenConfig } from "./solen.config";
import { veraConfig } from "./vera.config";
import type { ProductConfig } from "../types";

export const brandRegistry: ProductConfig[] = [kovaConfig, solenConfig, veraConfig];
export const defaultBrandConfig: ProductConfig = kovaConfig;
