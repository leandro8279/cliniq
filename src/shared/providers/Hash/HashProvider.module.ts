import { Module } from "@nestjs/common";

import { BCryptHashProvider } from "./BCryptHashProvider";
import { HASH_PROVIDER } from "./HashProvider.interface";

@Module({
  providers: [
    {
      provide: HASH_PROVIDER,
      useFactory: () => {
        return new BCryptHashProvider();
      },
    },
  ],
  exports: [HASH_PROVIDER],
})
export class HashProviderModule {}
