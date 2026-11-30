export interface Contact {
  firstName: string;
  lastName: string;
  position: string;
  phone: string;
}

export interface Company {
  name: string;
  companyCode: string;
  vatCode: string;
  address: string;
  email: string;
  phone: string;
  contacts: Contact[];
}
