# Backend (NestJS + TypeORM) — regras sempre ativas

- Nunca usar `any` (nem implícito, nem `as any`, nem `catch (e: any)`).
- Camadas: domain não importa Nest/TypeORM; use case só conhece interfaces;
  controller só delega a IUseCase; infra devolve entidades de domínio via mapper.
- clinicId/unitId só via @CurrentTenant(); todo método de repositório filtra por tenant.
- Controller devolve valor puro ou WithMeta; erros são exceções Nest { code, message }.
  Nunca montar { data } / { error } à mão.
- Schema só por migration manual (synchronize: false), com up e down.
- Wiring com useFactory + Symbols; sem @Injectable() em domain/application.
- Sem @ts-ignore, eslint-disable, it.skip.
- Para criar/alterar rota, módulo, entidade ou migration: usar a skill backend-nova-rota.
- Módulo gabarito: src/modules/names.
