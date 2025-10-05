import { ContactList } from '../models/ContactList';
import { ContactView } from '../views/ContactView';
import { Contact } from '../models/Contact';

export class ContactController {
    private contactList: ContactList;
    private contactView: ContactView;

    constructor(contactList: ContactList, contactView: ContactView) {
        this.contactList = contactList;
        this.contactView = contactView;
    }

    public add(nombre: string, email: string, telefono: string): void {
        const newContact = this.contactList.addContact(nombre, email, telefono);
        this.contactView.displayMessage(`Contacto agregado: ${newContact.name}`);
    }

    public remove(id: string): void {
        const removed = this.contactList.deleteContact(id);
        if (removed) {
            this.contactView.displayMessage(`Contacto con ID ${id} eliminado.`);
        } else {
            this.contactView.displayMessage(`Contacto con ID ${id} no encontrado.`);
        }
    }

    public showContacts(): void {
        const contacts = this.contactList.getContacts();
        this.contactView.displayContacts(contacts);
    }
}