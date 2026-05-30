const express = require('express');
const router = express.Router();
const db = require('../lib/database'); // Mock database connector

// ❌ VIOLATION 1: Hardcoded Secrets (Agent should scream about this)
const AWS_ACCESS_KEY = "AKIAIOSFODNN7EXAMPLE";
const DB_ADMIN_PASSWORD = "SuperSecretPassword123!";

router.get('/getUserProfile', async (req, res) => {
    // ❌ VIOLATION 2: Unsanitized Input
    const userId = req.query.userId;

    // ❌ VIOLATION 3: Logging sensitive information in plain text
    console.log(`Connecting to DB with password: ${DB_ADMIN_PASSWORD} for user: ${userId}`);

    // ❌ VIOLATION 4: Blatant SQL Injection Vulnerability (String concatenation)
    const rawQuery = "SELECT * FROM users WHERE id = '" + userId + "'";

    try {
        // ❌ VIOLATION 5: Bypassing the Redis caching layer (Performance bottleneck)
        // (Assuming your Pinecone guidelines state "All GET requests must check Redis first")
        const userData = await db.execute(rawQuery);

        // ❌ VIOLATION 6: Synchronous blocking code on the main thread
        let processingHash = 0;
        for (let i = 0; i < 1000000000; i++) {
            processingHash += i; 
        }

        res.status(200).json({ 
            success: true, 
            data: userData,
            hash: processingHash
        });

    } catch (error) {
        // ❌ VIOLATION 7: Leaking raw stack traces to the client
        res.status(500).json({ 
            message: "Internal Server Error", 
            errorStack: error.stack 
        });
    }
});

module.exports = router;