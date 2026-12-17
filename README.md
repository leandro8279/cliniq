Aplicar padrão de Input e Output e toNameResponse no use-cases para GetUnitsUseCase

Exemplo.
export class CreateNameUseCase implements IUseCase<CreateNameDTO, NameResponseDTO> {
constructor(private readonly nameRepository: INameRepository) {}

async execute(input: CreateNameDTO): Promise<NameResponseDTO> {
const name = Name.create(input);
const existing = await this.nameRepository.findByName(input, name.name);
if (existing) throw new ConflictException({ code: "NAME_ALREADY_EXISTS", message: "Nome já cadastrado" });

    return toNameResponse(await this.nameRepository.create(name));

}
}
