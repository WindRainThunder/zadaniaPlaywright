export type UserData = {
  name: string;
  surname: string;
  email: string;
  domain: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  birthDate: string;
  position: string;
  salary: string;
  contractType: string;
  startTime: string;
  endTime: string;
  notes: string;
  isActivated: boolean;
  isAdmin: boolean;
};

function generateUniqueId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function generatePhoneNumber() {
  return Array.from({ length: 9 }, () => Math.floor(Math.random() * 10)).join(
    "",
  );
}

export function createUniqueUser(): UserData {
  const id = generateUniqueId();

  return {
    name: "Test",
    surname: `User${id}`,
    email: `test.user.${id}@example.com`,
    domain: `test.user.${id}@example.com`,
    password: "Test1234!",
    confirmPassword: "Test1234!",
    phoneNumber: generatePhoneNumber(),
    birthDate: "1995-01-15",
    position: "IT",
    salary: "12000",
    contractType: "B2B",
    startTime: "2026-06-15",
    endTime: "2026-12-31",
    notes: `Created by automated test ${id}`,
    isActivated: true,
    isAdmin: false,
  };
}
