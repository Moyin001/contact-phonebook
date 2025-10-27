
const contactModal = document.getElementById("contactModal");

const contactForm = document.getElementById("contact-form");


const tbody = document.getElementById('tbody');
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const emailAddressInput = document.getElementById("emailAddress");
const phoneNumberInput = document.getElementById("phoneNumber");





const contactContainer = document.querySelector(".contact-buttons");


// const firstNameInput = contactModal["firstName"];
// const lastNameInput = contactModal["lastName"];
// const emailAddressInput = contactModal["emailAddress"];
// const phoneNumberInput = contactModal["phoneNumber"];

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
  const tableRow = document.createElement("tr");
  const tableCheckbox = document.createElement('td')
    //  set attribute
  const contactFirstName = document.createElement("td");
  const contactLastName = document.createElement("td");
  const contactEmailAddress = document.createElement("td");
  const contactPhoneNumber = document.createElement("td");

  // const contactFullname = document.createElement("td");

  // fill the content
  // contactFirstName.innerText = "first name" + firstName;
  // contactLastName.innerText = "last name" + lastName;
  // contactEmailAddress.innerText = "email address" + emailAddress;
  // contactPhoneNumber.innerText = "phone number" + phoneNumber;

  contactFirstName.innerText = firstName;
  contactLastName.innerText = lastName;
  // contactFullname.innerText
  // = `${firstName} ${lastName}`;
  contactEmailAddress.innerText =  emailAddress;
  contactPhoneNumber.innerText =  phoneNumber;

  // const contactFullname = contactFirstName + contactLastName
 
 

  // add to the dom
  tableRow.append( 
    tableCheckbox,
    contactFirstName, 
    contactLastName,
    contactEmailAddress, 
    contactPhoneNumber);

    tbody.appendChild(tableRow)
  


};

Contacts.forEach(createContactElement);

contactForm.onsubmit = (e) => {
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

  const modal = bootstrap.Modal.getInstance(contactModal);
  modal.hide();
};

const newBackgroundColor = document.querySelector('.save-btn');

function changeBackgroundColor() {
  newBackgroundColor.style.backgroundColor = 'green';
};

newBackgroundColor.addEventListener('click', changeBackgroundColor);


