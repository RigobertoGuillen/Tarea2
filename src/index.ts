import { ContactList } from './models/ContactList';
import { ContactView } from './views/ContactView';
import { ContactController } from './controllers/ContactController';

// Instanciar los componentes principales
const model = new ContactList();
const view = new ContactView();
const controller = new ContactController(model, view);


controller.showContacts();

controller.add('Rigo Guillen', 'rigo.guillen@email.com', '99999999');
controller.add('Jose Diaz', 'jose.diaz@email.com', '88888888');

controller.showContacts();

controller.remove('1');

controller.remove('3');

controller.showContacts();