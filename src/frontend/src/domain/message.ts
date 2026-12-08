import { currentDate } from "../shared/datetime";
import { User } from "./user"

export type Message = {
    content: string,
    author: User,
    createdAt: Date
}

export const MESSAGE_MAX_LENGTH = 2000

export function normalizeMessageContent(content: string): string {
    return content.trim()
}

/**
 * Valide le contenu d'un message (déjà normalisé ou non).
 * @returns le message d'erreur, ou undefined si le contenu est valide.
 */
export function validateMessageContent(content: string): string | undefined {
    const normalized = normalizeMessageContent(content)

    if (normalized.length == 0)
        return 'Le message est vide.'
    if (normalized.length > MESSAGE_MAX_LENGTH)
        return `Le message ne doit pas dépasser ${MESSAGE_MAX_LENGTH} caractères.`

    return undefined
}

export function createMessage(author: User, content: string): Message {
    return {
        content,
        author,
        createdAt: currentDate?.now() // TODO gérer le fait qu'on l'appelle trop tôt et que currentDate est null
    };
}
