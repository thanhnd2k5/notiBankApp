import Joi from 'joi'

export const createNotificationRequest = Joi.object({
    package_name: Joi.string().default(''),
    title: Joi.string().default(''),
    body: Joi.string().default(''),
    bank_name: Joi.string().default(''),
    raw_data: Joi.object().default({}),
})

export const updateNotificationRequest = Joi.object({
    package_name: Joi.string().default(''),
    title: Joi.string().default(''),
    body: Joi.string().default(''),
    bank_name: Joi.string().default(''),
    transaction_amount: Joi.number().default(0),
    transaction_type: Joi.string().default(''),
    balance: Joi.number().default(0),
    raw_data: Joi.object().default({}),
})