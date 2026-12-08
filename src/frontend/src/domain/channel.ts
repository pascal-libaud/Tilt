import { Message } from "./message"
import { User } from "./user"

export type Channel = {
    name: string,
    users: User[],
    messages: Message[]
}

export const CHANNEL_NAME_MAX_LENGTH = 50

export function normalizeChannelName(name: string): string {
    return name.trim()
}

/**
 * Valide un nom de canal (déjà normalisé ou non).
 * @returns le message d'erreur, ou undefined si le nom est valide.
 */
export function validateChannelName(name: string, existingNames: string[]): string | undefined {
    const normalized = normalizeChannelName(name)

    if (normalized.length == 0)
        return 'Le nom du canal est obligatoire.'
    if (normalized.length > CHANNEL_NAME_MAX_LENGTH)
        return `Le nom du canal ne doit pas dépasser ${CHANNEL_NAME_MAX_LENGTH} caractères.`
    if (/[\p{Cc}\p{Cf}]/u.test(normalized))
        return 'Le nom du canal contient des caractères non autorisés.'
    if (existingNames.some(n => n.localeCompare(normalized, undefined, { sensitivity: 'base' }) == 0))
        return 'Un canal portant ce nom existe déjà.'

    return undefined
}

export function addUser(channel: Channel, user: User) {
    return { ...channel, users: [...channel.users, user] }
}

export function addMessage(channel: Channel, message: Message) {
    return { ...channel, messages: [...channel.messages, message] }
}
