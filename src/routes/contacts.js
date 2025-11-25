const express = require('express');
const router = express.Router();
const controller = require('../controllers/contactsController');
const { body, param, query } = require('express-validator');
const validate = require('../middleware/validate');

// create
router.post('/',
  body('firstName').notEmpty().withMessage('firstName is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  validate,
  controller.create
);

// list with optional pagination/search
router.get('/',
  query('limit').optional().isInt({ min:1, max:100 }),
  query('offset').optional().isInt({ min:0 }),
  controller.list
);

// get by id
router.get('/:id',
  param('id').isInt().withMessage('id must be an integer'),
  validate,
  controller.get
);

// put (replace)
router.put('/:id',
  param('id').isInt(),
  body('email').optional().isEmail().withMessage('Valid email required'),
  body('firstName').optional().notEmpty(),
  validate,
  controller.update
);

// patch
router.patch('/:id',
  param('id').isInt(),
  controller.patch
);

// delete
router.delete('/:id',
  param('id').isInt(),
  validate,
  controller.remove
);

module.exports = router;
