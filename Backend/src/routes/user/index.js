import {Router} from 'express'
import authRouter from './auth.router'
import profileRouter from './profile.route'
import notificationsRouter from './notifications.router'    

const user = Router()

user.use('/auth', authRouter)
user.use('/profile', profileRouter)
user.use('/notifications', notificationsRouter)

export default user
