const express = require("express")
const controller = require("../controllers/usoia.controller")
const router = express.Router()

router.get("/", controller.listar)
router.get("/total", controller.totais)
router.post("/", controller.criar)
router.put("/:id", controller.atualizar)
router.delete("/:id", controller.excluir)

module.exports = router
