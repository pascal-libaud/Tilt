import { useState, ChangeEvent, FormEvent } from 'react';
import { default as ReactModal } from 'react-modal';

type CustomModalProps = {
    isOpen: boolean
    onRequestClose: () => void
    onSubmit: (name: string) => void
    validate?: (name: string) => string | undefined
    maxLength?: number
}

const Modal = ({ isOpen, onRequestClose, onSubmit, validate, maxLength }: CustomModalProps) => {
    const [name, setName] = useState('');
    const [touched, setTouched] = useState(false);

    const error = validate?.(name)

    const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
        setTouched(true);
    }

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setTouched(true);
        if (error)
            return;

        onSubmit(name);
        setName('');
        setTouched(false);
    }

    return (
        <ReactModal
            isOpen={isOpen}
            onRequestClose={onRequestClose}
            contentLabel="Nouveau canal">
            <form onSubmit={handleSubmit}>
                <h2>Entrez le nom du canal</h2>
                <input type="text" value={name} maxLength={maxLength} onChange={handleNameChange} aria-invalid={touched && !!error} />
                <button type="submit" disabled={!!error}>Valider</button>
                {touched && error && <p role="alert">{error}</p>}
            </form>
        </ReactModal>
    )
}

export default Modal; // TODO la reprendre pour la rendre jolie !
