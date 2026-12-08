import { CHANNEL_NAME_MAX_LENGTH, validateChannelName } from './channel';
import { MESSAGE_MAX_LENGTH, validateMessageContent } from './message';

describe('validateChannelName', () => {
    const existing = ['Général', 'Dev'];

    test('accepte un nom valide', () => {
        expect(validateChannelName('  Projets  ', existing)).toBeUndefined();
    });

    test('refuse un nom vide ou composé d\'espaces', () => {
        expect(validateChannelName('', existing)).toBeDefined();
        expect(validateChannelName('   ', existing)).toBeDefined();
    });

    test('refuse un nom trop long', () => {
        expect(validateChannelName('a'.repeat(CHANNEL_NAME_MAX_LENGTH), existing)).toBeUndefined();
        expect(validateChannelName('a'.repeat(CHANNEL_NAME_MAX_LENGTH + 1), existing)).toBeDefined();
    });

    test('refuse un doublon, sans tenir compte de la casse, des accents ni des espaces', () => {
        expect(validateChannelName('dev', existing)).toBeDefined();
        expect(validateChannelName(' general ', existing)).toBeDefined();
    });

    test('refuse les caractères de contrôle et invisibles', () => {
        expect(validateChannelName('a\u0000b', existing)).toBeDefined();
        expect(validateChannelName('a‮b', existing)).toBeDefined();
    });
});

describe('validateMessageContent', () => {
    test('accepte un message valide', () => {
        expect(validateMessageContent('Bonjour')).toBeUndefined();
    });

    test('refuse un message vide ou composé d\'espaces', () => {
        expect(validateMessageContent('')).toBeDefined();
        expect(validateMessageContent(' \n\t ')).toBeDefined();
    });

    test('refuse un message trop long', () => {
        expect(validateMessageContent('a'.repeat(MESSAGE_MAX_LENGTH))).toBeUndefined();
        expect(validateMessageContent('a'.repeat(MESSAGE_MAX_LENGTH + 1))).toBeDefined();
    });
});
