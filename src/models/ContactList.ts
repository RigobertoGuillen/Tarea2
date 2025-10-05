import { Contact } from './Contact';

export class ContactList {
  private contacts: Contact[] = [];

  getContacts(): Contact[] {
    return this.contacts;
  }


  addContact(name: string, email: string, telefono: string): Contact {
    const newContact: Contact = {
      id: (this.contacts.length + 1).toString(),
      name,
      email,
      telefono
    };
    this.contacts.push(newContact);
    return newContact;
  }

  deleteContact(id: string): boolean {
    const index = this.contacts.findIndex(contact => contact.id === id);
    if (index !== -1) {
      this.contacts.splice(index, 1);
      return true;
    }
    return false;
  }
}