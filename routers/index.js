const router = require("express").Router()
const userRouter = require("./user.routers")
const districtRouter = require("./distic.routers")
const toolRouter = require("./tool.router")
const shopRouter = require("./shop.routes")
const shop_toolRouter = require("./shop_tool.routes")
const ordersRouter = require("./orders.routes")

router.use("/user", userRouter)
router.use("/district", districtRouter)
router.use("/tool", toolRouter)
router.use("/shop", shopRouter)
router.use("/shop_tool", shop_toolRouter)
router.use("/orders", ordersRouter)


module.exports = router