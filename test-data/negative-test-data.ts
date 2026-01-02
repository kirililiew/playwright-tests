import { faker } from "@faker-js/faker";

export const negativeLoginCases = [
  {
    title: "empty email and password",
    email: "  ",
    password: "  ",
    expectedError: "email can't be blank",
    expectedErrorAPI: "can't be blank",
  },
  {
    title: "email only spaces",
    email: "       ",
    password: process.env.PASSWORD!,
    expectedError: "email can't be blank",
    expectedErrorAPI: "can't be blank",
  },
  {
    title: "password only space",
    email: process.env.EMAIL!,
    password: "  ",
    expectedError: "password can't be blank",
    expectedErrorAPI: "can't be blank",
  },
  {
    title: "invalid email and password",
    email: "alister22222@abv.bg",
    password: "1234567",
    expectedError: "email or password is invalid",
    expectedErrorAPI: "is invalid",
  },
  {
    title: "invalid password",
    email: process.env.EMAIL!,
    password: "1234567",
    expectedError: "email or password is invalid",
    expectedErrorAPI: "is invalid",
  },
];

export const negativeRegistrationCases = [
  {
    title: "username has already been taken",
    username: process.env.USER_NAME!,
    email: faker.internet.email(),
    password: faker.internet.password({ length: 8 }),
    error: "username has already been taken",
    expectedErrorAPI: "has already been taken",
  },
  {
    title: "email has already been taken",
    username: faker.internet.username(),
    email: process.env.EMAIL!,
    password: faker.internet.password({ length: 8 }),
    error: "email has already been taken",
    expectedErrorAPI: "has already been taken",
  },
  {
    title: "password is too short (minimum is 8 characters)",
    username: faker.internet.username(),
    email: faker.internet.email(),
    password: faker.internet.password({ length: 7 }),
    error: "password is too short (minimum is 8 characters)",
    expectedErrorAPI: "is too short (minimum is 8 characters)",
  },
  {
    title: "password can't be blank",
    username: faker.internet.username(),
    email: faker.internet.email(),
    password: "          ",
    error: "password can't be blank",
    expectedErrorAPI: "can't be blank",
  },
];
