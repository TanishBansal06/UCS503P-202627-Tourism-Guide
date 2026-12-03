const express = require("express");
const { userAuth } = require("../middleware/auth");
const { HistoricalPlace } = require("../Models");

const placeRouter = express.Router();

// ================= GET ALL HISTORICAL PLACES (WITH SEARCH & FILTER) =================
placeRouter.get(["/places", "/api/places"], async (req, res) => {
    try {
        const { city, category, q } = req.query;
        let places = await HistoricalPlace.find({});

        if (city && city.toLowerCase() !== "all") {
            places = places.filter(p => (p.location && p.location.city || "").toLowerCase() === city.toLowerCase());
        }

        if (category && category.toLowerCase() !== "all") {
            places = places.filter(p => (p.category || "").toLowerCase() === category.toLowerCase());
        }

        if (q && q.trim()) {
            const query = q.toLowerCase().trim();
            places = places.filter(p => {
                const name = (p.name || "").toLowerCase();
                const desc = (p.description || "").toLowerCase();
                const pCity = (p.location && p.location.city || "").toLowerCase();
                const arch = (p.architecture || "").toLowerCase();
                return name.includes(query) || desc.includes(query) || pCity.includes(query) || arch.includes(query);
            });
        }

        res.json(places);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ================= GET HISTORICAL PLACE BY ID =================
placeRouter.get(["/places/:id", "/api/places/:id"], async (req, res) => {
    try {
        const placeId = req.params.id;
        const place = await HistoricalPlace.findById(placeId);

        if (!place) {
            return res.status(404).json({ error: "Historical place not found" });
        }

        res.json(place);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ================= GET AUDIO GUIDE FOR PLACE =================
placeRouter.get(["/places/:id/audio", "/api/places/:id/audio"], async (req, res) => {
    try {
        const placeId = req.params.id;
        const place = await HistoricalPlace.findById(placeId);

        if (!place) {
            return res.status(404).json({ error: "Historical place not found" });
        }

        const audioScript = place.audioGuideText || `Welcome to ${place.name} in ${place.location.city}. ${place.description} Constructed around ${place.establishedYear || "the historic era"}, it stands as an enduring symbol of cultural architecture. ${place.culturalImportance}`;

        res.json({
            placeId: place._id,
            name: place.name,
            city: place.location.city,
            audioScript,
            durationEstimateSeconds: Math.round(audioScript.split(" ").length / 2.5)
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ================= ADD HISTORICAL PLACE =================
placeRouter.post(["/places", "/api/places"], userAuth, async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({ error: "Only platform administrators can add historical places" });
        }

        const body = req.body || {};
        const name = (body.name || "").trim();
        const city = (body.location?.city || body.city || "").trim();
        const address = (body.location?.address || body.address || `${name}, ${city}`).trim();
        const state = (body.location?.state || body.state || "").trim();
        const country = (body.location?.country || body.country || "India").trim();

        let description = (body.description || "").trim();
        let history = (body.history || "").trim();

        if (!name || !city) {
            return res.status(400).json({ error: "Monument name and city are required." });
        }

        if (description.length < 20) {
            description = `${description} Located in ${city}, ${country}, ${name} is an iconic heritage landmark.`.trim();
        }
        if (history.length < 50) {
            history = `${history} ${name} in ${city}, ${country} stands as an enduring historical monument showcasing rich architectural heritage and cultural importance.`.trim();
        }

        let images = Array.isArray(body.images) ? body.images.filter(Boolean) : [];
        if (images.length === 0 && body.imageUrl && body.imageUrl.trim()) {
            images = [body.imageUrl.trim()];
        }
        if (images.length === 0) {
            images = ["https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80"];
        }

        let interestingFacts = [];
        if (Array.isArray(body.interestingFacts)) {
            interestingFacts = body.interestingFacts.map(f => String(f).trim()).filter(Boolean);
        } else if (typeof body.interestingFacts === "string" && body.interestingFacts.trim()) {
            interestingFacts = body.interestingFacts.split(/\r?\n/).map(f => f.trim()).filter(Boolean);
        }

        const placePayload = {
            name,
            description,
            history,
            location: {
                address,
                city,
                state,
                country,
                ...(body.location?.lat !== undefined || body.lat !== undefined ? { lat: Number(body.location?.lat ?? body.lat) } : {}),
                ...(body.location?.lng !== undefined || body.lng !== undefined ? { lng: Number(body.location?.lng ?? body.lng) } : {})
            },
            category: body.category || "monument",
            establishedYear: body.establishedYear ? Number(body.establishedYear) : undefined,
            avgVisitDurationMins: body.avgVisitDurationMins ? Number(body.avgVisitDurationMins) : 90,
            area: body.area || city,
            architecture: (body.architecture || "Historic regional architectural craftsmanship.").trim(),
            culturalImportance: (body.culturalImportance || `${name} is a celebrated cultural and architectural monument in ${city}.`).trim(),
            audioGuideText: (body.audioGuideText || `Welcome to ${name} in ${city}. ${description}`).trim(),
            images,
            interestingFacts,
            guideAvailable: body.guideAvailable !== undefined ? Boolean(body.guideAvailable) : true
        };

        const historicalPlace = new HistoricalPlace(placePayload);
        await historicalPlace.save();

        res.status(201).json({
            message: "Historical place added successfully!",
            data: historicalPlace
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ================= UPDATE HISTORICAL PLACE =================
placeRouter.patch(["/places/:id", "/api/places/:id"], userAuth, async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({ error: "Only administrators can update historical places" });
        }

        const updatedPlace = await HistoricalPlace.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedPlace) {
            return res.status(404).json({ error: "Historical place not found" });
        }

        res.json({
            message: "Historical place updated successfully",
            data: updatedPlace
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ================= DELETE HISTORICAL PLACE =================
placeRouter.delete(["/places/:id", "/api/places/:id"], userAuth, async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({ error: "Only administrators can delete historical places" });
        }

        const deletedPlace = await HistoricalPlace.findByIdAndDelete(req.params.id);
        if (!deletedPlace) {
            return res.status(404).json({ error: "Historical place not found" });
        }

        res.json({ message: "Historical place deleted successfully" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = placeRouter;
