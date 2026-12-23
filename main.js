import express from 'express'
import { connectDb } from './db.js'
import { Odam } from './userschema.js'

connectDb()


const app = express()

app.use(express.json())

// GET — Barcha odamlarni olish
app.get('/odamlar', async (req, res) => {
    try {
        const odamlar = await Odam.find()
        res.status(200).json(odamlar)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// POST — Yangi odam yaratish
app.post('/odamlar', async (req, res) => {
    try {
        const yangiOdam = await Odam.create(req.body)

        res.status(201).json({
            message: 'Odam muvaffaqiyatli yaratildi',
            data: yangiOdam
        })
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
})

// GET — ID orqali bitta odamni olish
app.get('/odamlar/:id', async (req, res) => {
    try {
        const odam = await Odam.findById(req.params.id)

        if (!odam) {
            return res.status(404).json({
                message: 'Odam topilmadi'
            })
        }

        res.status(200).json(odam)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
})

// PATCH — Odam ma'lumotlarini yangilash
app.patch('/odamlar/:id', async (req, res) => {
    try {
        const odam = await Odam.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        )

        if (!odam) {
            return res.status(404).json({
                message: 'Odam topilmadi'
            })
        }

        res.status(200).json(odam)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
})

// DELETE — Odamni o'chirish
app.delete('/odamlar/:id', async (req, res) => {
    try {
        const odam = await Odam.findByIdAndDelete(req.params.id)

        if (!odam) {
            return res.status(404).json({
                message: 'Odam topilmadi'
            })
        }

        res.status(200).json({
            message: 'Odam muvaffaqiyatli ochirildi'
        })
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
})

// Serverni ishga tushirish
app.listen(4000, () => {
    console.log('Server running http://localhost:4000')
})
