const express = require("express");
const bcrypt = require("bcrypt");
const { User, HistoricalPlace } = require("../Models");
const { userAuth } = require("../middleware/auth");

const guideRouter = express.Router();

// ================= GET ALL GUIDES (WITH LANGUAGE & CITY FILTER) =================
guideRouter.get(["/guides", "/api/guides"], async (req, res) => {
    try {
        const { language, city, placeId } = req.query;
        let guides = await User.find({ role: "guide" }, { password: 0 });

        if (language && language.toLowerCase() !== "all") {
            const langLower = language.toLowerCase();
            guides = guides.filter(g =>
                Array.isArray(g.languages) && g.languages.some(l => l.toLowerCase() === langLower)
            );
        }

        if (placeId) {
            guides = guides.filter(g =>
                g.guideProfile &&
                Array.isArray(g.guideProfile.placesCovered) &&
                g.guideProfile.placesCovered.some(p => String(p) === String(placeId))
            );
        }

        if (city && city.toLowerCase() !== "all") {
            const cityLower = city.toLowerCase();
            guides = guides.filter(g => {
                const bio = (g.bio || "").toLowerCase();
                const country = (g.country || "").toLowerCase();
                return bio.includes(cityLower) || country.includes(cityLower);
            });
        }

        res.json(guides);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ================= GET GUIDE BY ID =================
guideRouter.get(["/guides/:id", "/api/guides/:id"], async (req, res) => {
    try {
        const guideId = req.params.id;
        const guide = await User.findOne(
            { _id: guideId, role: "guide" },
            { password: 0 }
        );

        if (!guide) {
            return res.status(404).json({ error: "Guide not found" });
        }

        res.json(guide);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ================= ADD LOCAL GUIDE (ADMIN ONLY) =================
guideRouter.post(["/guides", "/api/guides"], userAuth, async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({ error: "Only administrators can add local guides." });
        }

        const firstName = (req.body.firstName || "").trim();
        const lastName = (req.body.lastName || "").trim() || "Guide";
        const emailId = (req.body.emailId || req.body.email || "").toLowerCase().trim();
        const rawPassword = req.body.password || "Guide@123";

        if (!firstName || !emailId) {
            return res.status(400).json({ error: "Guide first name and email are required." });
        }

        const existing = await User.findOne({
            $or: [
                { emailId },
                { emailId: { $regex: new RegExp(`^${emailId}$`, "i") } }
            ]
        });
        if (existing) {
            return res.status(400).json({ error: "An account with this email already exists." });
        }

        const passwordHash = await bcrypt.hash(rawPassword, 10);

        let languages = ["English", "Hindi"];
        if (Array.isArray(req.body.languages) && req.body.languages.length > 0) {
            languages = req.body.languages.map(l => String(l).trim()).filter(Boolean);
        } else if (typeof req.body.languages === "string" && req.body.languages.trim()) {
            languages = req.body.languages.split(",").map(l => l.trim()).filter(Boolean);
        }

        const experience = Number(req.body.experience ?? req.body.guideProfile?.experience ?? 3);
        const hourlyRate = Number(req.body.hourlyRate ?? req.body.guideProfile?.hourlyRate ?? 25);

        const guideData = {
            firstName,
            lastName,
            emailId,
            password: passwordHash,
            role: "guide",
            country: (req.body.country || "India").trim(),
            languages,
            bio: (req.body.bio || "Certified local historical tour guide.").trim(),
            guideProfile: {
                experience: Number.isNaN(experience) ? 3 : experience,
                hourlyRate: Number.isNaN(hourlyRate) ? 25 : hourlyRate,
                rating: 5.0,
                reviewCount: 0,
                placesCovered: Array.isArray(req.body.placesCovered) ? req.body.placesCovered : [],
                availability: true
            }
        };

        if (req.body.profilePhoto && req.body.profilePhoto.trim()) {
            guideData.profilePhoto = req.body.profilePhoto.trim();
        }

        const guide = new User(guideData);
        await guide.save();

        const sanitized = guide.toObject ? guide.toObject() : { ...guide };
        delete sanitized.password;

        res.status(201).json({
            message: "Local guide added successfully!",
            data: sanitized
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ================= DELETE LOCAL GUIDE (ADMIN ONLY) =================
guideRouter.delete(["/guides/:id", "/api/guides/:id"], userAuth, async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({ error: "Only administrators can remove local guides." });
        }

        const guide = await User.findOne({ _id: req.params.id, role: "guide" });
        if (!guide) {
            return res.status(404).json({ error: "Local guide not found." });
        }

        await User.findByIdAndDelete(guide._id);
        res.json({ message: "Local guide removed successfully!" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = guideRouter;
