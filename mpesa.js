const express = require('express');
const router = express.Router();
const fetch = require('node-fetch');
const Order = require('../models/Order');

// M-Pesa payment request
router.post('/stkpush', async (req, res) => {
  try {
    const { phone, amount, orderId } = req.body;
    
    // This is a simplified version. In a real implementation, you would use:
    // 1. Safaricom's Daraja API credentials
    // 2. Generate access tokens
    // 3. Make the STK Push request
    
    // For demonstration purposes, we'll simulate a successful payment
    setTimeout(async () => {
      // Update order with M-Pesa code
      try {
        await Order.findByIdAndUpdate(orderId, {
          mpesaCode: `MPESA${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
          status: 'confirmed'
        });
        
        res.json({ 
          success: true, 
          message: 'Payment request sent successfully',
          mpesaCode: `MPESA${Math.random().toString(36).substring(2, 10).toUpperCase()}`
        });
      } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating order' });
      }
    }, 2000);
    
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// M-Pesa callback (for real implementation)
router.post('/callback', (req, res) => {
  // This endpoint would receive payment confirmation from Safaricom
  console.log('M-Pesa callback received:', req.body);
  res.status(200).send('Callback received');
});

module.exports = router;