
const contactModal = document.getElementById("contactModal");
const contactContainer = document.querySelector(".contact-buttons");
const firstNameInput = contactModal["firstName"];
const lastNameInput = contactModal["lastName"];
const emailAddressInput = contactModal["emailAddress"];
const phoneNumberInput = contactModal["phoneNumber"];

const Contacts = [];

const addContact = (firstName, lastName, emailAddress, phoneNumber) => {
  Contacts.push({
    firstName,
    lastName,
    emailAddress,
    phoneNumber
  });

  return {
    firstName,
    lastName,
    emailAddress,
    phoneNumber
  };
};

const createContactElement = ({firstName, lastName, emailAddress, phoneNumber}) =>{
  const contactList = document.createElement("div");
  const contactFirstName = document.createElement("h3");
  const contactLastName = document.createElement("h3");
  const contactEmailAddress = document.createElement("p");
  const contactPhoneNumber = document.createElement("p");

  // fill the content
  contactFirstName.innerText = "first name" + firstName;
  contactLastName.innerText = "last name" + lastName;
  contactEmailAddress.innerText = "email address" + emailAddress;
  contactPhoneNumber.innerText = "phone number" + phoneNumber;
 

  // add to the dom
  contactList.append(contactFirstName, 
    contactLastName, 
    contactEmailAddress, 
    contactPhoneNumber);

  contactContainer.appendChild(contactList);


};

Contacts.forEach(createContactElement);

contactModal.onsubmit = (e) => {
  e.preventDefault(); // Prevent form submission

  const newContact = addContact(
    firstNameInput.value,
    lastNameInput.value,
    emailAddressInput.value,
    phoneNumberInput.value
  );
  createContactElement(newContact);

  firstNameInput.value = "";  
  lastNameInput.value = "";
  emailAddressInput.value = "";
  phoneNumberInput.value = "";
};
