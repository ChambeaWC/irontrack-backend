import Joi from "joi";

export const loginSchema = Joi.object({
  username: Joi.string().trim().min(3).required(),
  password: Joi.string().min(3).required(),
});

export const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  username: Joi.string().trim().min(3).max(50).required(),
  password: Joi.string().min(3).required(),
});