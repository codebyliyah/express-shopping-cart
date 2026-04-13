var express = require('express');
var router = express.Router();

/* GET /cart -> Retrieve cart from cookies */
router.get('/', function(req, res) {
    const cart = req.cookies.cart ? JSON.parse(req.cookies.cart) : [];
    res.json(cart);
});

/* POST /cart/add -> Add item to cart and store in cookies */
router.post('/add', function(req, res) {
    let cart = req.cookies.cart ? JSON.parse(req.cookies.cart) : [];
    const newItem = req.body;

    cart.push(newItem);

    // Save to cookie (stringified)
    res.cookie('cart', JSON.stringify(cart), { httpOnly: true });
    res.status(200).json({ message: 'Item added to cookie', cart: cart });
});

/* POST /cart/clear -> Clear the shopping cart cookie */
router.post('/clear', function(req, res) {
    res.clearCookie('cart');
    res.status(200).json({ message: 'Cart cleared' });
});

module.exports = router;