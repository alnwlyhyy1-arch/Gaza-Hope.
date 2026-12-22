
const express = require("express");
const path = require("path");
const db = require("./database");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(__dirname));

// Test API
app.get("/api", (req, res) => {
    res.json({
        message: "Welcome to Gaza Hope API",
        status: "Server is running successfully"
    });
});

// Create donation
app.post("/api/donations", (req, res) => {
    try {
        const { name, email, amount } = req.body;

        // Validate amount
        if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid donation amount"
            });
        }

        // Save donor and donation together
        const createDonation = db.transaction(() => {
            let donorId = null;

            if (name || email) {
                const donor = db.prepare(`
                    INSERT INTO donors (name, email)
                    VALUES (?, ?)
                `).run(name || null, email || null);

                donorId = donor.lastInsertRowid;
            }

            const donation = db.prepare(`
                INSERT INTO donations
                (donor_id, amount, currency, payment_method, status)
                VALUES (?, ?, 'USD', 'USDT', 'pending')
            `).run(donorId, Number(amount));

            return donation.lastInsertRowid;
        });

        const donationId = createDonation();

        res.status(201).json({
            success: true,
            message: "Donation request created successfully",
            donationId,
            amount: Number(amount),
            currency: "USD",
            paymentMethod: "USDT",
            status: "pending"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(
        `Gaza Hope server running at http://localhost:${PORT}`
    );
});
