const express = require("express");
const router = express.Router(); 

const customerController = require("../controllers/customerController"); 
const { createCustomer, updateCustomer } = require("../validators/customer"); 
// CRUD клиентов
router.get("/", customerController.getAllCustomers); 
router.get("/:id", customerController.getCustomerById); 

router.post("/", auth, ...createCustomer, customerController.createCustomer); 
router.put("/:id", auth, ...updateCustomer, customerController.updateCustomer); 

router.delete(
  "/:id",
  auth,
  customerController.deleteCustomer,
);

module.exports = router;