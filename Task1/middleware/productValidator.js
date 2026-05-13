const { body } = require('express-validator');

const validationSchema = (next) => {
    return [
        body('title')
            .notEmpty().withMessage('title cant be empty')
            .isLength({ min: 3 }).withMessage('title must be at least 3 chars'),

        body('description')
            .notEmpty().withMessage('description cant be empty')
            .isLength({ min: 50 }).withMessage('description must be at least 50 chars'),

        body('price')
            .notEmpty().withMessage('price cant be empty')
    ];
};

module.exports = validationSchema;