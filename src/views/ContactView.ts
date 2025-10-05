import { Contact } from '../models/Contact';

export class ContactView {

  
displayContacts(contacts: Contact[]): void {
    if (contacts.length === 0) {
        console.log('No hay contactos disponibles.');
        return;
    }
    contacts.forEach(contact => {
        console.log(`ID: ${contact.id}`);
        console.log(`Name: ${contact.name}`);
        console.log(`Email: ${contact.email}`);
        console.log(`Telefono: ${contact.telefono}`);
            console.log('-------------------');
        });
    }

    displayMessage(message: string): void {
        console.log(message);
    }
}

