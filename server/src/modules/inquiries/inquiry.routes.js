import { Router } from 'express'
import { createWhatsAppInquiry } from './inquiry.controller.js'
const router = Router()
router.post('/whatsapp', createWhatsAppInquiry)
export default router
