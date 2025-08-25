
export enum Role {
    User = 'user',
    Model = 'model',
}

export interface Message {
    id: string;
    role: Role;
    content: string;
}
