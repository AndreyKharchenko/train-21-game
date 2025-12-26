export class Player {
    readonly id: string;
    readonly name: string;
    readonly createdDate: Date;
    readonly winnersNumber: number;

    constructor(name: string) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.createdDate = new Date();
        this.winnersNumber = 0;
    }
}