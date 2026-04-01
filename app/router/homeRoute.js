const express = require("express");

const router = express.Router();

const HomeController = require("../controller/HomeController");

router.get("/", HomeController.Index);
router.get("/error", HomeController.error);
router.get("/blank", HomeController.blank);
router.get("/buttons", HomeController.buttons);
router.get("/cards", HomeController.cards);
router.get("/charts", HomeController.charts);
router  .get("/forgotpassword", HomeController.forgotpassword);
router.get("/login", HomeController.login);
router.get("/register", HomeController.register);
router.get("/tables", HomeController.tables);
router.get("/utilitiesanimation", HomeController.utilitiesanimation);
router.get("/utilitiesborder", HomeController.utilitiesborder);
router.get("/utilitiescolor", HomeController.utilitiescolor);
router.get("/utilitiesother", HomeController.utilitiesother);


module.exports = router;