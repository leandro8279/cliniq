import { Module } from "@nestjs/common";

import { JwtTokenProvider } from "@/shared/providers/Token/JwtTokenProvider";
import { TOKEN_PROVIDER } from "@/shared/providers/Token/TokenProvider.interface";

@Module({
  providers: [
    {
      provide: TOKEN_PROVIDER,
      useFactory: () => {
        const secret = process.env.JWT_SECRET;
        if (!secret) throw new Error("Variável de ambiente ausente: JWT_SECRET");
        return new JwtTokenProvider(secret);
      },
    },
  ],
  exports: [TOKEN_PROVIDER],
})
export class TokenProviderModule {}
