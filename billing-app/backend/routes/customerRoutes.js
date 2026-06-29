const express = require("express");
const router = express.Router();

const {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  getNextCustomerCode,
} = require("../controllers/customerController");

router.get("/next-code", getNextCustomerCode);

router.get("/", getCustomers);
router.post("/", createCustomer);
router.put("/:id", updateCustomer);
router.delete("/:id", deleteCustomer);

module.exports = router;