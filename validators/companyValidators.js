import { body } from "express-validator";

export const companyRegisterValidators = [
  body("company_name")
    .trim()
    .notEmpty()
    .withMessage("Company name is required"),

  body("address")
    .trim()
    .notEmpty()
    .withMessage("Address is required"),

  body("city")
    .trim()
    .notEmpty()
    .withMessage("City is required"),

  body("state")
    .trim()
    .notEmpty()
    .withMessage("State is required"),

  body("country")
    .trim()
    .notEmpty()
    .withMessage("Country is required"),

  body("postal_code")
    .trim()
    .notEmpty()
    .withMessage("Postal code is required"),

  body("industry")
    .trim()
    .notEmpty()
    .withMessage("Industry is required"),

  // Optional fields
  body("website").optional({ checkFalsy: true }).isURL().withMessage("Website must be a valid URL"),
  body("founded_date").optional({ checkFalsy: true }).isISO8601().withMessage("Founded date must be a valid date"),
  body("social_links").optional({ checkFalsy: true }).custom((value) => {
    try {
      JSON.parse(value);
      return true;
    } catch (e) {
      throw new Error("Social links must be a valid JSON string");
    }
  })
];
